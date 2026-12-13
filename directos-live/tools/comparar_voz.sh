#!/usr/bin/env bash
# Comparación PRIVADA de la toma de un presentador humano con el audio de referencia ya existente en el repo.
# Solo mide (tono, ritmo). No reproduce, no sintetiza, no clona. Todo queda en directos-live/privado/ (ignorado por git).
# Uso: tools/comparar_voz.sh /ruta/a/toma_humana.(wav|m4a|mp3)
set -euo pipefail
AQUI="$(cd "$(dirname "$0")/.." && pwd)"; REPO="$AQUI/.."; OUT="$AQUI/privado"; mkdir -p "$OUT"
[ $# -eq 1 ] || { echo "uso: $0 toma_humana.wav"; exit 1; }
for v in 2026-12-07_cho-marcial-calima-voz 2026-12-08_cho-marcial-viento-voz; do
  ffmpeg -v error -y -i "$REPO/videos/$v.mp4" -vn -ac 1 -ar 16000 "$OUT/ref_$v.wav"; done
ffmpeg -v error -y -i "$1" -vn -ac 1 -ar 16000 "$OUT/toma_humana.wav"
python3 -I "$AQUI/tools/analiza_voz.py" "$OUT"/ref_*.wav "$OUT/toma_humana.wav" | tee "$OUT/comparacion.json"
echo "Guardado en $OUT (privado, fuera de git)."
