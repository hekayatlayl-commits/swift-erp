#!/usr/bin/env bash
# push the current commit and trigger a Render deploy via the private deploy hook
set -e
cd "$(dirname "$0")"
TOKEN=$(cat /workspace/.swift-deploy-token)
HOOK=$(cat /workspace/.swift-deploy-hook)
git push "https://${TOKEN}@github.com/hekayatlayl-commits/swift-erp.git" master:main
sleep 2
curl -s -X POST "$HOOK" -o /dev/null -w 'deploy-hook:%{http_code}\n'
