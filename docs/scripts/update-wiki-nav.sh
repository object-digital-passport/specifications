#!/usr/bin/env bash
# Full Wiki catalogue publication; remote is unchanged in default preview mode.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
WORKDIR="$(mktemp -d)"
trap 'rm -rf "$WORKDIR"' EXIT
export GIT_TERMINAL_PROMPT=0
git clone --quiet https://github.com/object-digital-passport/specifications.wiki.git "$WORKDIR/wiki"
node "$ROOT/docs/check-wiki.mjs"
node "$ROOT/docs/scripts/sync-wiki.mjs" "$WORKDIR/wiki" "$@"
