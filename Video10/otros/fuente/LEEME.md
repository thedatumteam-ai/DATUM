# Vídeo 10 · ¿Qué pasaría si España dejara de tener rey? — fuente

1. Voz: ElevenLabs (Danny, eleven_v4), con atempo 1.1 → `voice48.wav`.
2. `python3 mktl.py` genera la línea de tiempo con los tiempos por palabra de ElevenLabs.
3. `npm i playwright@1.63.0 d3-geo@3 d3-array@3` y `node render.js` produce los fotogramas.
4. `node wt.js && python3 audio10.py` mezcla la voz con efectos cortos.
5. Codifica con ffmpeg a 30 fps, 1080x1920. `node cover_shot.js` hace la portada.

- Banderas: flag-icons (MIT). Mapas: Natural Earth. Datos y enlaces: PDF del guion.
