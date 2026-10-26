#!/usr/bin/env bash
set -euo pipefail

APP_ID="${AMPLIFY_APP_ID:-dzndzk7ijvr45}"
BRANCH="${AMPLIFY_BRANCH:-main}"
export AWS_REGION="${AWS_REGION:-us-east-1}"

cd "$(dirname "$0")/.."
npm run build

ZIP="$(mktemp -t galpex-dist).zip"
(cd dist && zip -qr "$ZIP" .)

read -r JOB_ID URL < <(aws amplify create-deployment --app-id "$APP_ID" --branch-name "$BRANCH" \
  --query '[jobId,zipUploadUrl]' --output text)
curl -sSf -X PUT -H 'Content-Type: application/zip' --upload-file "$ZIP" "$URL" -o /dev/null
aws amplify start-deployment --app-id "$APP_ID" --branch-name "$BRANCH" --job-id "$JOB_ID" >/dev/null
rm -f "$ZIP"

echo "Deploy #$JOB_ID iniciado..."
while true; do
  STATUS=$(aws amplify get-job --app-id "$APP_ID" --branch-name "$BRANCH" --job-id "$JOB_ID" \
    --query 'job.summary.status' --output text)
  case "$STATUS" in
    SUCCEED) echo "Publicado: https://$BRANCH.$APP_ID.amplifyapp.com"; break ;;
    FAILED | CANCELLED) echo "Deploy falhou: $STATUS" >&2; exit 1 ;;
    *) sleep 5 ;;
  esac
done
