# Vídeo 11 · ¿Qué pasaría si volviera la mili obligatoria a España? — fuente

1. Voz: ElevenLabs (Danny, eleven_v4) → `voz.mp3` (está en `../narracion_elevenlabs_danny.mp3`); `ffmpeg -i voz.mp3 -af "atempo=1.1,loudnorm=I=-15:TP=-1.5" -ar 48000 -ac 1 voice48.wav`.
2. `python3 words.py && python3 mktl.py` genera la línea de tiempo con los tiempos por palabra de ElevenLabs.
3. `npm i playwright@1.63.0 d3-geo@3 d3-array@3` y `node render.js` produce los fotogramas.
4. `node wt.js && python3 audio11.py` mezcla la voz con efectos cortos.
5. Codifica con ffmpeg a 30 fps, 1080x1920. `node cover_shot.js` hace la portada.

- Banderas: flag-icons (MIT). Mapas: Natural Earth. Datos y enlaces: PDF del guion.
