# Vídeo 09 · ¿Cuántos años tardarías en comprarte un piso en Europa? — fuente

Misma canalización que los vídeos anteriores.

1. Voz: ElevenLabs (Danny), con atempo 1.10 → `voice.wav`.
2. `python3 align.py voice.wav` genera `timeline.json`/`timeline.js`.
3. `node render.js` produce los fotogramas; usa Playwright, d3-geo y d3-array en node_modules.
4. `node wt.js && python3 audio9.py` mezcla la voz con efectos cortos, sin música de fondo.
5. Codifica con ffmpeg a 30 fps, 1080x1920.

- Banderas: paquete flag-icons (MIT).
- Mapas: Natural Earth.
- Datos: Deloitte Property Index, 15.ª edición (octubre de 2026), precios de vivienda nueva por m² en 2025; Eurostat (earn_nt_net), sueldo neto anual con el salario medio en 2025. Años = precio de 70 m² ÷ sueldo neto.
