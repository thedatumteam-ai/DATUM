# Vídeo 07 · ¿Qué pasaría si España y Portugal fueran un solo país? — fuente

Misma canalización que los vídeos anteriores.

1. Voz: ElevenLabs (Danny, eleven_v4), con atempo 1.1 → `voice48.wav`. Texto en `prompt.txt`.
2. `python3 mktl.py` genera `timeline.json`/`timeline.js` con los tiempos por palabra que devuelve ElevenLabs (ya no hace falta `align.py`).
3. `node render.js` produce los fotogramas; usa Playwright, d3-geo y d3-array en node_modules.
4. `node wt.js && python3 audio7.py` mezcla la voz con efectos cortos, sin música de fondo.
5. Codifica con ffmpeg a 30 fps, 1080x1920. `node cover_shot.js` hace la portada.

- Banderas: paquete flag-icons (MIT).
- Mapas: Natural Earth.
- Datos: Eurostat (población 2026 y PIB 2025), Parlamento Europeo, La Moncloa y Eurofound (salario mínimo 2026), Real Instituto Elcano (2016).
