#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."
cp starter-recovery/server.mjs server.mjs
printf '%s  %s\n' b518afcc16de051f74e19d9a1a7864c5b16199d1426c2bed8927c34a8d84e44c server.mjs | sha256sum --check
node starter-recovery/free-talk.mjs
node --check server.mjs
