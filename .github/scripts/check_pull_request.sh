#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2026 Contribuidores do RPGFree
# SPDX-License-Identifier: GPL-3.0-or-later
# Checks the pull request title (Conventional Commits) and the DCO sign-off of each commit.
# Expects PR_TITLE, BASE_SHA and HEAD_SHA in the environment.
set -euo pipefail

status=0
pattern='^(feat|fix|docs|refactor|test|perf|ci|chore|build|spike|style|revert)(\([a-z0-9/._-]+\))?!?: .+'
if ! [[ "$PR_TITLE" =~ $pattern ]]; then
  echo "PR title is not a Conventional Commit: $PR_TITLE"
  status=1
fi
for sha in $(git rev-list --no-merges "$BASE_SHA..$HEAD_SHA"); do
  if ! git log -1 --format=%B "$sha" | grep -qE '^Signed-off-by: .+ <.+>'; then
    echo "Commit without Signed-off-by: $(git log -1 --format='%h %s' "$sha")"
    status=1
  fi
done
exit $status
