#!/usr/bin/env bash
set -euo pipefail

# Idempotent dev tooling for a markdown documentation repository.
# The default Cloud Agent image already provides Node.js and npm. We install the
# markdown lint/render CLIs into a self-contained .cursor/node_modules tree so no
# writable global npm prefix or PATH mutation is required.
repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$repo_root/.cursor"

npm install --no-audit --no-fund

echo "Installed markdown tooling:"
./node_modules/.bin/markdownlint-cli2 --version
./node_modules/.bin/markdown-it --help >/dev/null 2>&1 && echo "markdown-it CLI ready"
