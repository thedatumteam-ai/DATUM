// Portada TikTok vídeo 02 (1080x1920). Sin el nombre del país, para no romper el misterio del gancho.
window.drawCover = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  bg(); tacticalGrid(0, 0.04);
  const p = merc([9.6, 47.3], 26000);
  drawMap(p, { hl: { LIE: 'rgba(212,175,55,0.95)', CHE: 'rgba(255,255,255,0.05)', AUT: 'rgba(255,255,255,0.05)' }, hlStroke: { LIE: '#fff3c4', CHE: 'rgba(255,255,255,0.45)', AUT: 'rgba(255,255,255,0.45)' } });
  const c = p(LIE);
  ring(c[0], c[1], 90, GOLD_RGB, 0.9, 4); ring(c[0], c[1], 170, GOLD_RGB, 0.4, 3);
  label(c[0] + 170, c[1] - 150, '?', { size: 170, color: GOLD });
  const g = ctx.createLinearGradient(0, 0, 0, 720); g.addColorStop(0, 'rgba(0,0,0,0.92)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 720);
  const g2 = ctx.createLinearGradient(0, 1150, 0, H); g2.addColorStop(0, 'rgba(0,0,0,0)'); g2.addColorStop(0.3, 'rgba(0,0,0,0.85)'); ctx.fillStyle = g2; ctx.fillRect(0, 1150, W, H);
  ctx.save(); ctx.font = '700 64px Osw'; ctx.letterSpacing = '14px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = GOLD; ctx.shadowBlur = 20; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 547, 150); ctx.restore();
  label(540, 310, 'EL PAÍS CON', { size: 96, color: '#fff' });
  label(540, 435, 'MÁS EMPLEOS', { size: 140, color: GOLD });
  label(540, 565, 'QUE HABITANTES', { size: 110, color: '#fff' });
  // comparativa
  ctx.save(); ctx.fillStyle = 'rgba(8,8,8,0.9)'; ctx.fillRect(60, 1250, 960, 250); ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.strokeRect(60, 1250, 960, 250); ctx.fillStyle = GOLD; ctx.fillRect(60, 1250, 10, 250); ctx.restore();
  label(300, 1355, '43.441', { size: 104, color: GOLD }); label(300, 1450, 'EMPLEOS', { size: 40, color: GOLD, ls: 6 });
  label(540, 1375, '>', { size: 110, color: '#fff' });
  label(780, 1355, '40.886', { size: 104, color: '#fff' }); label(780, 1450, 'HABITANTES', { size: 40, color: '#fff', ls: 6 });
  // sello
  ctx.save(); ctx.translate(540, 1205); ctx.rotate(-0.06); ctx.fillStyle = GOLD; ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 20; ctx.fillRect(-250, -44, 500, 88); ctx.restore();
  ctx.save(); ctx.translate(540, 1205); ctx.rotate(-0.06); label(0, 2, '2.º MÁS RICO DEL MUNDO', { size: 46, color: '#0A0A0A' }); ctx.restore();
  label(540, 1580, '…PERO TIENE TRUCO 👀', { size: 56, color: '#fff' });
  label(540, 1670, 'PIB por habitante · datos de 2024', { size: 24, font: 'Inter', w: 600, color: 'rgba(255,255,255,0.55)' });
  finish(0);
};
