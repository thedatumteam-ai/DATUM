// Portada vídeo 11 (1080x1920). Zona clave dentro del recorte 3:4 (y 240–1680).
window.drawCover = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; bigBg(0);
  ctx.save(); ctx.font = '700 64px Osw'; ctx.letterSpacing = '14px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 547, 150); ctx.restore();
  label(540, 325, '¿Y SI VOLVIERA', { size: 130, color: '#fff' }); label(540, 492, 'LA MILI?', { size: 190, color: GOLD });
  spain(1000, 3500); helmet(540, 880, 520, -0.05);
  stamp(540, 1225, 'OBLIGATORIA', 1, RED2, -0.05, 135);
  label(290, 1445, '42% SÍ', { size: 115, color: GOLD }); label(790, 1445, '53% NO', { size: 115, color: REDT });
  label(540, 1590, '¿TÚ QUÉ VOTARÍAS?', { size: 84, color: '#fff' });
  finish(0);
};
