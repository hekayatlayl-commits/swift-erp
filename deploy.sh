#!/usr/bin/env bash
# push the current commit and trigger a Render deploy via the private deploy hook
set -e
cd "$(dirname "$0")"
TOKEN=$(cat /workspace/.swift-deploy-token)
HOOK=$(cat /workspace/.swift-deploy-hook)
git push "https://${TOKEN}@github.com/hekayatlayl-commits/swift-erp.git" master:main
sleep 2
out=$(curl -s -X POST "$HOOK")
echo "deploy-hook: $out"
case "$out" in
  *'"deploy"'*) : ;;
  *) echo "WARNING: no deploy created (hook dropped it — a build was probably in progress). Re-run ./deploy.sh in a minute." ;;
esac
