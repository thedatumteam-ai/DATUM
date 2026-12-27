// Portada vídeo 12 (1080x1920). Zona clave dentro del recorte 3:4 (y 240–1680).
window.drawCover = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; bigBg(0);
  ctx.save(); ctx.font = '700 64px Osw'; ctx.letterSpacing = '14px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 547, 150); ctx.restore();
  label(540, 325, '¿Y SI ESPAÑA PROHIBIERA', { size: 98, color: '#fff' }); label(540, 485, 'LOS TOROS?', { size: 190, color: GOLD });
  spain(960, 3500); bull(540, 1000, 490); ban(540, 975, 330, 1);
  for (const [x, c, a, b, f] of [[55, GOLD, 'ÉL: SÍ', 'PROHIBIRLOS', person], [555, TEAL, 'ELLA: NO', 'PROHIBIRLOS', woman]]) { card(x, 1335, 470, 210, c, 1, 'rgba(8,8,8,0.92)'); f(x + 85, 1450, 125, c); label(x + 300, 1410, a, { size: 82, color: c }); label(x + 300, 1495, b, { size: 46, color: '#fff' }); }
  label(540, 1615, '¿TÚ QUÉ VOTARÍAS?', { size: 80, color: '#fff' }); finish(0);
};
