#!/bin/bash
set -e

# Only deploy committed work
if [ -n "$(git status --porcelain)" ]; then
  echo "Uncommitted changes — commit (and push) before deploying."
  git status --short
  exit 1
fi

npm run build
rsync -avz --delete public/ djj-server:/home/forge/djjadvisory.com/public/

echo "Deployed $(git rev-parse --short HEAD) to djjadvisory.com"
