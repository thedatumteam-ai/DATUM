// Portada TikTok vídeo 05 (1080x1920). Zona clave dentro del recorte 3:4 (y 240–1680).
window.drawCover = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  ctx.fillStyle = '#0A0A0A'; ctx.fillRect(0, 0, W, H);
  euMap(0, { c: [5, 46.5], s: 1250, y: 1040 }, a3 => {
    if (a3 === 'ESP') return { fill: 'rgba(212,160,23,0.95)', glow: GOLD, stroke: '#fff3c4', lw: 3, dx: -90, dy: 60 };
    if (a3 === 'GBR') return { fill: 'rgba(140,140,140,0.35)', stroke: 'rgba(255,255,255,0.5)', dx: -50, dy: -20 };
    if (EU27.has(a3)) return { fill: 'rgba(212,175,55,0.22)', stroke: `rgba(${GOLD_RGB},0.5)` };
  });
  // crack line where Spain broke away
  ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.setLineDash([18, 12]); ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 10;
  ctx.beginPath(); ctx.moveTo(170, 1080); ctx.lineTo(300, 1050); ctx.lineTo(400, 1085); ctx.lineTo(520, 1060); ctx.stroke(); ctx.restore();
  const g = ctx.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, 'rgba(0,0,0,0.94)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 760);
  ctx.save(); ctx.font = '700 64px Osw'; ctx.letterSpacing = '14px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = GOLD; ctx.shadowBlur = 20; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 547, 150); ctx.restore();
  label(540, 310, '¿Y SI ESPAÑA', { size: 120, color: '#fff' });
  label(540, 450, 'SALIERA', { size: 150, color: GOLD });
  label(540, 590, 'DE LA UE?', { size: 150, color: GOLD });
  flag('es', 70, 1180, 150, 1); flag('eu', 860, 690, 150, 1);
  ctx.save(); ctx.fillStyle = 'rgba(8,8,8,0.9)'; ctx.fillRect(60, 1390, 960, 170); ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.strokeRect(60, 1390, 960, 170); ctx.fillStyle = GOLD; ctx.fillRect(60, 1390, 10, 170); ctx.restore();
  label(540, 1445, 'LO QUE PERDERÍAMOS…', { size: 58, color: '#fff' });
  label(540, 1510, 'Y LO QUE GANARÍAMOS', { size: 58, color: GOLD });
  label(540, 1630, '¿TÚ QUÉ VOTARÍAS? 👀', { size: 54, color: '#fff' });
  finish(0);
};
