# Vídeo 06 · ¿Qué es el capitalismo? Explicado con una panadería — fuente

Misma canalización que los vídeos 01 y 02.

1. Voz: ElevenLabs (Danny), con atempo 1.15 → `voice.wav`.
2. `python3 align.py voice.wav` genera `timeline.json`/`timeline.js`.
3. `node render.js` produce los fotogramas; usa Playwright, d3-geo y d3-array en node_modules.
4. `node wt.js && python3 audio6.py` mezcla la voz con efectos cortos, sin música de fondo.
5. Codifica con ffmpeg a 30 fps, 1080x1920.

- Banderas: paquete flag-icons (MIT).
- Mapas: Natural Earth.
- Datos: Eurostat y Ministerio de Hacienda (gasto público de España, 2024), Banque de France (Francia, 2024).
