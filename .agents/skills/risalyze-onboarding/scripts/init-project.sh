#!/usr/bin/env bash
set -euo pipefail
command -v node >/dev/null || { echo "Node.js 20+ required" >&2; exit 1; }
exec node "$(dirname "$0")/init-project.mjs" "$@"
