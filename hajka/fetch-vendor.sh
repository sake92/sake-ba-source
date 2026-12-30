#!/bin/sh
# Skida tinyasr (Apache-2.0) wasm + model za bs/hr/sr, zaključano na commit.
set -eu
cd "$(dirname "$0")/.."; mkdir -p static/hajka/vendor; cd static/hajka/vendor
BASE=https://raw.githubusercontent.com/dkaraush/tinyasr/c2e03f26442ab2e4b9e14c3919a85eede2f86d84
for f in LICENSE web/tinyasr.wasm web/tinyasr-relaxed.wasm models/silero_vad.onnx.gz models/bg-sr-hr-bs-sl-mk.tzf.gz; do
  curl -fL --retry 3 -o "$(basename "$f")" "$BASE/$f"
done
