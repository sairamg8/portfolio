#!/usr/bin/env bash
# Select a stable tag from the tested push. No writes to the protected branch.
set -euo pipefail
test "$(git rev-parse HEAD)" = "$GITHUB_SHA"
base=${BEFORE:-HEAD^1}
changed=$(git diff --no-renames --name-only "$base" HEAD -- . \
  ':(exclude,icase)docs/**' ':(exclude,icase)*.md' ':(exclude,icase)*.rst' \
  ':(exclude,icase)*.mdx' ':(exclude,icase)LICENSE*' ':(exclude,icase)CHANGELOG*')
if [[ -z "$changed" ]]; then
  echo 'Documentation only. No release.'
  exit 0
fi
stable='^v(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$'
latest=
tags=$(git tag --sort=-v:refname -l 'v*')
for t in $tags; do
  [[ $t =~ $stable ]] || continue
  if [[ $(git rev-parse "$t^{commit}") == "$GITHUB_SHA" ]]; then
    echo "Already tagged $t"
    exit 0
  fi
  if [[ -z "$latest" ]]; then latest=$t; fi
done
tag=v0.1.0
if [[ -n "$latest" ]]; then
  tag="${latest%.*}.$(( ${latest##*.} + 1 ))"
fi
declared=v${1:-}
if [[ $declared =~ $stable ]]; then
  tag=$(printf '%s\n' "$declared" "$tag" | sort -V | tail -1)
fi
echo "tag=$tag" >> "$GITHUB_OUTPUT"
echo "Selected $tag for $GITHUB_SHA"
