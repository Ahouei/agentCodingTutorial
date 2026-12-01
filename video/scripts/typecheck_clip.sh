#!/usr/bin/env bash
# Type-check one clip (and what it imports) without the rest of src/, so clips built in parallel do not block each other.
#   scripts/typecheck_clip.sh 07
set -euo pipefail
cd "$(dirname "$0")/.."
npx tsc --noEmit --jsx react-jsx --strict --skipLibCheck --moduleResolution bundler --module esnext --target es2022 --resolveJsonModule "src/clips/Clip$1.tsx"
echo "Clip$1: types ok"
