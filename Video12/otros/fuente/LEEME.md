# Vídeo 12 · ¿Qué pasaría si España prohibiera los toros? — fuente (debate a dos voces)

1. Voces: ElevenLabs eleven_v4. Danny (él, `voz_E.mp3`) y Nerea (ella, `voz_A.mp3`), cada una en una sola toma con todas sus frases separadas por `[pause]`. Copias: `../voz_E_danny.mp3` y `../voz_A_nerea.mp3`. Los tiempos por palabra vienen con la propia generación (`words_E.json`, `words_A.json`), sin gastar en transcripción.
2. `ffmpeg -i voz_X.mp3 -af "atempo=1.1,loudnorm=I=-15:TP=-1.5" -ar 48000 -ac 1 voz_X48.wav` para cada voz.
3. `npm i playwright@1.63.0 d3-geo@3 d3-array@3` y `bash build.sh`: `mktl.py` recorta e intercala las frases, y después se dibuja, se mezcla (`audio12.py`) y se codifica.
4. `node cover_shot.js` hace la portada y `python3 guion_pdf.py salida.pdf`, el guion.

- Banderas: flag-icons (MIT). Mapas: Natural Earth. Datos y enlaces: PDF del guion.
