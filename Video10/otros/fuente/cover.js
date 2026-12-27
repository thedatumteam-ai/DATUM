// Portada vídeo 10 (1080x1920). Zona clave dentro del recorte 3:4 (y 240–1680).
window.drawCover = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; bigBg(0);
  ctx.save(); ctx.font = '700 64px Osw'; ctx.letterSpacing = '14px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 547, 150); ctx.restore();
  label(540, 320, '¿Y SI ESPAÑA DEJARA', { size: 112, color: '#fff' }); label(540, 475, 'DE TENER REY?', { size: 150, color: GOLD });
  spain(1010, 3500, 1, 24);
  crown(540, 690, 260, '#FFE9A8', 0.22);
  label(290, 960, '37%', { size: 210, color: '#fff' }); label(290, 1100, 'MONARQUÍA', { size: 66, color: '#fff' });
  label(790, 960, '37%', { size: 210, color: '#fff' }); label(790, 1100, 'REPÚBLICA', { size: 66, color: '#fff' });
  stamp(540, 1340, 'EMPATE', 1, RED2, -0.05, 130);
  label(540, 1560, '¿TÚ QUÉ VOTARÍAS?', { size: 84, color: '#fff' });
  finish(0);
};
