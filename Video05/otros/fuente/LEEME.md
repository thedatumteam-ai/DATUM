# Vídeo 05 · ¿Qué pasaría si España saliera de la UE? — fuente

Misma canalización que los vídeos 01 y 02.

1. Voz: ElevenLabs (Danny), con atempo 1.12 → `voice.wav`.
2. `python3 align.py voice.wav` genera `timeline.json`/`timeline.js`.
3. `node render.js` produce los fotogramas; usa Playwright, d3-geo y d3-array en node_modules.
4. `node wt.js && python3 audio5.py` mezcla la voz con efectos cortos, sin música de fondo.
5. Codifica con ffmpeg a 30 fps, 1080x1920.

- Banderas: paquete flag-icons (MIT).
- Mapas: Natural Earth.
- Datos: Ministerio de Economía (2025), OBR (2022 y 2024), Hacienda (PRTR), MAPA (PAC 2025), INE (PERE 2026), Comisión Europea.
