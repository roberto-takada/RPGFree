#!/usr/bin/env python3
# SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
# SPDX-License-Identifier: GPL-3.0-or-later
"""Fails when a dependency has a license outside the GPL-3.0-or-later compatible allow list (RNF-27).

Run after `dotnet restore`: npm licenses come from the lockfiles, NuGet ones from the .nuspec files.
"""

import json
import os
import pathlib
import re
import sys
import xml.etree.ElementTree as ET

ALLOWED = {
    "0BSD", "Apache-2.0", "BlueOak-1.0.0", "BSD-2-Clause", "BSD-3-Clause", "CC0-1.0",
    "CC-BY-4.0", "GPL-3.0-only", "GPL-3.0-or-later", "ISC", "LGPL-2.1-or-later",
    "LGPL-3.0-only", "LGPL-3.0-or-later", "MIT", "MIT-0", "MPL-2.0", "OFL-1.1",
    "Python-2.0", "Unlicense",
}
# Packages whose metadata has no SPDX expression, reviewed by hand: {"name@version": "license"}.
REVIEWED: dict[str, str] = {}

ROOT = pathlib.Path(__file__).resolve().parents[2]


def allowed(expression: str) -> bool:
    """Evaluates a simple SPDX expression: OR needs one allowed branch, AND needs all."""
    text = expression.replace("(", " ").replace(")", " ").strip()
    return any(
        all(part.strip() in ALLOWED for part in re.split(r"\s+AND\s+", option))
        for option in re.split(r"\s+OR\s+", text)
    )


def project_files(name: str):
    for path in ROOT.rglob(name):
        if not {"node_modules", "bin", "obj", ".git"} & set(path.parts):
            yield path


def npm_packages():
    for lock in project_files("package-lock.json"):
        for location, info in json.loads(lock.read_text()).get("packages", {}).items():
            if not location or info.get("link"):
                continue
            name = location.rsplit("node_modules/", 1)[-1]
            yield f"{name}@{info.get('version')}", info.get("license"), lock


def nuget_packages():
    cache = pathlib.Path(os.environ.get("NUGET_PACKAGES", pathlib.Path.home() / ".nuget" / "packages"))
    for lock in project_files("packages.lock.json"):
        for framework in json.loads(lock.read_text())["dependencies"].values():
            for name, info in framework.items():
                if info["type"] == "Project":
                    continue
                version = info["resolved"]
                nuspec = cache / name.lower() / version.lower() / f"{name.lower()}.nuspec"
                license_ = None
                if nuspec.exists():
                    for element in ET.parse(nuspec).iter():
                        if element.tag.endswith("}license") and element.get("type") == "expression":
                            license_ = element.text
                yield f"{name}@{version}", license_, lock


def main() -> int:
    seen, bad = set(), []
    for package, license_, lock in [*npm_packages(), *nuget_packages()]:
        seen.add(package)
        license_ = REVIEWED.get(package, license_)
        if not isinstance(license_, str) or not allowed(license_):
            bad.append(f"{package}: {license_ or 'no SPDX license found'} ({lock.relative_to(ROOT)})")
    if not seen:
        print("No dependencies found: the check did not run.")
        return 1
    print(f"Checked {len(seen)} packages.")
    for line in sorted(set(bad)):
        print("NOT ALLOWED", line)
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
