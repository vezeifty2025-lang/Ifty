#!/usr/bin/env bash
# One-time setup. Models go to $POV_MODELS (default ~/pov-models). Pass "novoice" to skip the AI-voice model.
set -euo pipefail; cd "$(dirname "$0")/.."; M="${POV_MODELS:-$HOME/pov-models}"; mkdir -p "$M"
npm install --no-audit --no-fund
PIP="python3 -m pip install -q"; $PIP -r requirements.txt 2>/dev/null || $PIP --break-system-packages -r requirements.txt
command -v ffmpeg >/dev/null || echo "!! install ffmpeg"; command -v espeak-ng >/dev/null || (apt-get update -qq && apt-get install -y -qq espeak-ng) || echo "!! install espeak-ng (needed only for the AI voice)"
B=https://github.com/k2-fsa/sherpa-onnx/releases/download
[ -d "$M/sherpa-onnx-whisper-small" ] || curl -L "$B/asr-models/sherpa-onnx-whisper-small.tar.bz2" | tar xj -C "$M"
[ "${1:-}" = novoice ] || [ -d "$M/kokoro-multi-lang-v1_0" ] || curl -L "$B/tts-models/kokoro-multi-lang-v1_0.tar.bz2" | tar xj -C "$M"
echo "Ready. Try: ./scripts/build.sh projects/_template test"
