# Vídeo 03 · Salario mínimo — fuente

Misma canalización que los vídeos 01 y 02.

1. Voz: ElevenLabs (Danny), con atempo 1.1 → `voice.wav`.
2. `python3 align.py voice.wav` genera `timeline.json`/`timeline.js`.
3. `node render.js` produce los fotogramas; usa Playwright, d3-geo y d3-array en node_modules.
4. `python3 audio3.py` mezcla la voz con efectos cortos, sin música de fondo.
5. Codifica con ffmpeg a 30 fps, 1080x1920.

- Banderas: paquete flag-icons (MIT).
- Mapas: Natural Earth.
- Datos: Eurostat, julio 2026.
