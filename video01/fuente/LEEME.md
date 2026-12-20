# Vídeo 01 · Así podría empezar una tercera guerra mundial (TikTok 9:16)

Generado a partir del guion `DATUM · Vídeo 01 ...pdf`.

- Voz: Kokoro TTS (voz masculina `em_alex`, español), velocidad 1.2.
- Animación: canvas HTML (`anim.html` + `anim.js`) con mapas reales de Natural Earth (dominio público), renderizada fotograma a fotograma con Playwright.
- Música y efectos: sintetizados con `audio.py` (sin derechos de terceros).

## Regenerar
```
npm install                       # d3-geo
pip install kokoro-onnx soundfile scipy
# modelos: kokoro-v1.0.onnx y voices-v1.0.bin (releases de thewh1teagle/kokoro-onnx) en ../models
python3 tts.py em_alex 1.2        # voice.wav + timeline.json (regenerar timeline.js después)
node render.js                    # frames/ + scenes.json
ffmpeg -i voice.wav -ar 48000 -ac 1 voice48.wav && python3 audio.py
ffmpeg -framerate 30 -i frames/f%05d.jpg -i mix.wav -c:v libx264 -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -af loudnorm=I=-14:TP=-1.5 -shortest final.mp4
```
Para cambiar textos de pantalla o escenas, editar `anim.js`; la narración está en `segments.json`.

## Versión ElevenLabs (recomendada)
- Voz: «Aaron Abad – Storyteller en Castellano» (ElevenLabs, modelo eleven_v4), una sola toma: `../narracion_elevenlabs_aaron_abad.mp3`.
- `align.py <audio.wav>` corta la toma en los 36 segmentos (silencios + duraciones esperadas) y reescribe `timeline.json`/`timeline.js`; después `node render.js`, `audio.py` y ffmpeg como arriba (con ese audio como `voice.wav`).
