#!/usr/bin/env bash
set -euo pipefail

# Lint all markdown files in the repository.
repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$repo_root"
exec ./.cursor/node_modules/.bin/markdownlint-cli2 "**/*.md" "#.cursor"
