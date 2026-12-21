# Vídeo 02 · Así funciona el país más rico que nadie conoce (TikTok 9:16)

- Voz: ElevenLabs, «Danny – Your Storyteller» (castellano), modelo eleven_v4, una sola toma (`../narracion_elevenlabs_danny.mp3`), acelerada un 10 % (`atempo=1.1`).
- Animación: `anim.html` = `core.js` (utilidades compartidas con el Vídeo 01) + `scenes2.js` (escenas). Mapas de Natural Earth; `world.js` y `node_modules` son los del Vídeo 01 (`../../video01/fuente`).
- Sonido: `audio2.py` (drone + pulso electrónico sintetizado, corte de música 0,5 s antes de «Pero hay truco»).

Regenerar: `python3 align.py voz.wav` → `node render.js` → `ffmpeg -i voice.wav -ar 48000 -ac 1 voice48.wav && python3 audio2.py` → ffmpeg (ver Vídeo 01).
