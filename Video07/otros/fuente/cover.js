// Portada vídeo 07 (1080x1920). Zona clave dentro del recorte 3:4 (y 240–1680).
window.drawCover = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H);
  iberia(0, { c: [-3.6, 40], s: 3550, y: 1090 }, 0.75, { blur: 70 });
  const g = ctx.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, 'rgba(0,0,0,0.94)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 760);
  ctx.save(); ctx.font = '700 64px Osw'; ctx.letterSpacing = '14px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = GOLD; ctx.shadowBlur = 20; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 547, 160); ctx.restore();
  label(540, 325, '¿Y SI FUÉRAMOS', { size: 128, color: '#fff' });
  label(540, 505, 'UN SOLO PAÍS?', { size: 156, color: GOLD });
  flag('es', 500, 960, 230, 1); flag('pt', 95, 1010, 170, 1);
  label(345, 1090, '+', { size: 170, color: '#fff' });
  ctx.save(); ctx.fillStyle = 'rgba(8,8,8,0.92)'; ctx.fillRect(60, 1440, 960, 190); ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.strokeRect(60, 1440, 960, 190); ctx.fillStyle = GOLD; ctx.fillRect(60, 1440, 10, 190); ctx.restore();
  label(540, 1492, '61 MILLONES DE PERSONAS', { size: 68, color: '#fff' });
  label(540, 1584, 'Y YA PASÓ UNA VEZ…', { size: 68, color: GOLD });
  finish(0);
};
