// Portada vídeo 09 (1080x1920). Zona clave dentro del recorte 3:4 (y 240–1680).
window.drawCover = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  bgBase(0);
  alpha(0.35, () => { ctx.save(); ctx.translate(540, 900); ctx.fillStyle = 'rgba(212,175,55,0.2)'; for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-50, -900); ctx.lineTo(50, -900); ctx.closePath(); ctx.fill(); } ctx.restore(); });
  ctx.save(); ctx.font = '700 64px Osw'; ctx.letterSpacing = '14px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = GOLD; ctx.shadowBlur = 20; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 547, 150); ctx.restore();
  label(540, 285, '¿CUÁNTOS AÑOS', { size: 100, color: '#fff' });
  label(540, 415, 'TARDARÍAS EN', { size: 100, color: '#fff' });
  label(540, 530, 'COMPRARTE UN PISO?', { size: 92, color: GOLD });
  const g = ctx.createRadialGradient(540, 860, 40, 540, 860, 420); g.addColorStop(0, 'rgba(212,175,55,0.25)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 560, W, 700);
  houseIcon(250, 840, 300, GOLD, 0.55);
  ctx.save(); ctx.shadowColor = GOLD; ctx.shadowBlur = 40; label(730, 800, '10,5', { size: 230, color: GOLD }); ctx.restore();
  label(730, 950, 'AÑOS', { size: 80, color: '#fff', ls: 14 });
  flag('es', 40, 600, 110, 1);
  stamp(540, 1110, 'SIN GASTAR NI 1 €', 1, RED2, -0.05, 64);
  ctx.save(); ctx.fillStyle = 'rgba(8,8,8,0.92)'; ctx.fillRect(60, 1250, 960, 230); ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.strokeRect(60, 1250, 960, 230); ctx.fillStyle = GOLD; ctx.fillRect(60, 1250, 10, 230); ctx.restore();
  flag('de', 110, 1295, 160, 1);
  label(640, 1310, 'EN ALEMANIA LOS PISOS', { size: 50, color: '#fff' });
  label(640, 1375, 'SON MÁS CAROS…', { size: 50, color: REDT });
  label(640, 1440, 'Y TARDAN MENOS', { size: 54, color: GREEN });
  label(540, 1590, '¿Y TÚ, CUÁNTOS AÑOS? 👇', { size: 50, color: 'rgba(255,255,255,0.85)', ls: 2 });
  finish(0);
};
