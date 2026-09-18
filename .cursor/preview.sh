#!/usr/bin/env bash
set -euo pipefail

# Render all markdown docs to HTML and serve them for live preview.
repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
port="${PORT:-8080}"

node "$repo_root/.cursor/render.mjs"

echo "Serving documentation preview at http://0.0.0.0:${port}"
cd "$repo_root/.cursor/preview"
exec python3 -m http.server "$port" --bind 0.0.0.0
