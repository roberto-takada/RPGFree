#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
# SPDX-License-Identifier: GPL-3.0-or-later
#
# Publishes the single executable for one runtime and packages it with the licenses.
# The web client must already be built (npm ci && npm run build in src/Client).
#
# Usage: bash build/publish.sh <linux-x64|win-x64> [output-directory]
# Output: <output-directory>/rpgfree-<rid>.tar.gz (Linux) or .zip (Windows); default "dist".
set -euo pipefail

export DOTNET_CLI_TELEMETRY_OPTOUT=1 DOTNET_GENERATE_ASPNET_CERTIFICATE=false DOTNET_NOLOGO=1

usage="usage: bash build/publish.sh <linux-x64|win-x64> [output-directory]"
rid="${1:?$usage}"
case "$rid" in
    linux-x64 | win-x64) ;;
    *) echo "$usage" >&2; exit 2 ;;
esac

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
mkdir -p "${2:-$root/dist}"
output="$(cd "${2:-$root/dist}" && pwd)"
notices="src/Client/dist/rpgfree-client/3rdpartylicenses.txt"

# Relative paths from here on: they mean the same to bash and to the Windows tools.
cd "$root"
staging="build/obj/$rid"
rm -rf "$staging"

# A release never reuses earlier outputs: incremental builds trust file timestamps.
dotnet build src/Server/RpgFree.Host/RpgFree.Host.csproj \
    --configuration Release --runtime "$rid" --no-incremental -p:ContinuousIntegrationBuild=true

dotnet publish src/Server/RpgFree.Host/RpgFree.Host.csproj \
    --configuration Release --runtime "$rid" --output "$staging" -p:ContinuousIntegrationBuild=true

cp LICENSE "$staging/LICENSE"
cp "$notices" "$staging/3rdpartylicenses.txt"

if [[ "$rid" == linux-* ]]; then
    archive="$output/rpgfree-$rid.tar.gz"
    tar -czf "$archive" -C "$staging" .
else
    archive="$output/rpgfree-$rid.zip"
    rm -f "$archive"
    # GitHub runners: 7z is on Windows and Ubuntu; zip is the fallback for other machines.
    if command -v 7z > /dev/null; then
        (cd "$staging" && 7z a -tzip "$(command -v cygpath > /dev/null && cygpath -w "$archive" || echo "$archive")" . > /dev/null)
    elif command -v zip > /dev/null; then
        (cd "$staging" && zip -qr "$archive" .)
    else
        echo "error: 7z or zip is required to package $rid" >&2
        exit 1
    fi
fi

echo "Packaged $archive"
