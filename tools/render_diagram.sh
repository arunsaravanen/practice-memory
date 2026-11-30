#!/usr/bin/env bash
# Render docs/architecture.mmd to docs/architecture.svg.
#
# The .mmd file is canonical (PM-38). The SVG is a build artifact that is
# committed anyway, because this repo has no remote and a reader should not
# need a toolchain to see the diagram.
#
# Why a script rather than a note in a doc: CLAUDE.md claimed for weeks that
# "everything renders from architecture.mmd" while nothing rendered from it at
# all. A command that exists is harder to forget than a sentence that does.
#
# Needs network on first run. mermaid-cli pulls a headless Chromium.
set -euo pipefail
cd "$(dirname "$0")/.."

SRC="docs/architecture.mmd"
OUT="docs/architecture.svg"

if command -v mmdc >/dev/null 2>&1; then
  RENDER=(mmdc)
else
  echo "mmdc not found, falling back to npx (downloads mermaid-cli + Chromium)" >&2
  RENDER=(npx -y @mermaid-js/mermaid-cli)
fi

"${RENDER[@]}" --input "$SRC" --output "$OUT" --backgroundColor transparent

echo "rendered $SRC -> $OUT"
echo "Re-run this after ANY edit to $SRC, or the committed SVG goes stale."
