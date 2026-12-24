#!/usr/bin/env bash
# Uso: ./crear.sh <video>              crea salida/<video>/<video>.mp4
#      ./crear.sh <video> 2,10,25      solo dibuja esos segundos, para revisar
set -euo pipefail
cd "$(dirname "$0")"
v="${1:?Diga qué video crear: $(ls videos | tr '\n' ' ')}"
[ -f "videos/$v/guion.json" ] || { echo "No existe videos/$v/guion.json" >&2; exit 1; }
python3 motor/voz.py "$v"
if [ -n "${2:-}" ]; then node motor/dibujar.cjs "$v" "$2"; exit; fi
python3 motor/sonido.py "$v" & s=$!
node motor/dibujar.cjs "$v"
wait "$s"
o="salida/$v"
ffmpeg -y -v error -framerate 30 -i "$o/cuadros/%05d.jpg" -i "$o/mezcla.wav" \
  -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:v libx264 -crf 20 -preset veryfast -c:a aac -b:a 192k -af loudnorm=I=-14:TP=-1.5 -ar 44100 -shortest -movflags +faststart "$o/$v.mp4"
rm -rf "$o/cuadros"
echo "Listo: estilo-animado/$o/$v.mp4"
