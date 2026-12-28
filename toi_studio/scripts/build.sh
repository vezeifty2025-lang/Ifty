#!/usr/bin/env bash
# build.sh <project> [final_name] : render picture, mix sound, join, quality-check. For one-part films; parts of a longer film are joined with merge.py
set -euo pipefail; cd "$(dirname "$0")/.."; P="${1%/}"; N="${2:-final}"
node engine/render.js "$P" video
python3 scripts/merge.py "$P/out/$N.mp4" "$P" --crf 17
python3 scripts/qc.py "$P/out/$N.mp4" "$(realpath "$P")"
