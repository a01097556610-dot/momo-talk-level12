#!/usr/bin/env bash
set -euo pipefail
origin=https://raw.githubusercontent.com/a01097556610-dot/momo-talk-level12
mkdir -p starter-recovery
curl -fsSL --max-time 30 "$origin/6847f1f66fb1df57a92c76ffad7c3c0004003f02/starter-recovery/server.mjs" -o server.mjs
curl -fsSL --max-time 30 "$origin/da327f80d3d94aa624c1b4d7d09086ca8524b3b2/starter-recovery/free-talk.mjs" -o starter-recovery/free-talk.mjs
curl -fsSL --max-time 30 "$origin/fbc2f136b6b28a640e255603dcab40cec95cac8a/anatomy.mjs" -o anatomy.mjs
printf '%s\n' 'b518afcc16de051f74e19d9a1a7864c5b16199d1426c2bed8927c34a8d84e44c  server.mjs' 'be64af0778347b4dcff3370552c8d10da9aa0dfacd3f416551794e42eae09431  starter-recovery/free-talk.mjs' | sha256sum --check
node starter-recovery/free-talk.mjs
grep -q '^if(await handleFreeTalk' server.mjs
sed -i '1i import { handleAnatomy } from "./anatomy.mjs";' server.mjs
sed -i '/^if(await handleFreeTalk/i if (path === "/anatomy" || path.startsWith("/anatomy/")) return await handleAnatomy(req,res);' server.mjs
node --check anatomy.mjs
node --check server.mjs
