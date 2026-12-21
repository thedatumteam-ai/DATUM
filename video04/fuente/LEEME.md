# Vídeo 04 · ¿Y si la IA hiciera tu trabajo mañana? — fuente

Misma canalización que los vídeos 01 y 02.

1. Voz: ElevenLabs (Danny), con atempo 1.15 → `voice.wav`.
2. `python3 align.py voice.wav` genera `timeline.json`/`timeline.js`.
3. `node render.js` produce los fotogramas; usa Playwright, d3-geo y d3-array en node_modules.
4. `python3 node wt.js && python3 audio4.py` mezcla la voz con efectos cortos, sin música de fondo.
5. Codifica con ffmpeg a 30 fps, 1080x1920.

- Banderas: paquete flag-icons (MIT).
- Globo: Natural Earth.
- Datos: FMI (2024), OIT y NASK (2025), Foro Económico Mundial (2025), Stanford Digital Economy Lab (2026).
