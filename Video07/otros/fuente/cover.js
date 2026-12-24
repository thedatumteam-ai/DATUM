// Portada vídeo 07 (1080x1920). Zona clave dentro del recorte 3:4 (y 240–1680).
window.drawCover = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  bgBase(0);
  alpha(0.35, () => { ctx.save(); ctx.translate(540, 1060); ctx.fillStyle = 'rgba(212,175,55,0.2)'; for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-50, -900); ctx.lineTo(50, -900); ctx.closePath(); ctx.fill(); } ctx.restore(); });
  ctx.save(); ctx.font = '700 64px Osw'; ctx.letterSpacing = '14px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = GOLD; ctx.shadowBlur = 20; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 547, 150); ctx.restore();
  label(540, 285, '¿QUÉ PASARÍA SI', { size: 96, color: '#fff' });
  label(540, 388, 'SE ACABARA EL', { size: 96, color: '#fff' });
  ctx.save(); ctx.shadowColor = GOLD; ctx.shadowBlur = 40; label(540, 565, 'PETRÓLEO', { size: 165, color: GOLD }); ctx.restore();
  label(540, 705, 'MAÑANA?', { size: 110, color: REDT });
  // empty barrel with last drop
  const g = ctx.createRadialGradient(540, 1060, 40, 540, 1060, 420); g.addColorStop(0, 'rgba(212,175,55,0.2)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 700, W, 800);
  barrel(540, 1030, 230, 0.06, 0);
  drop(540, 1295, 22);
  label(800, 920, '0%', { size: 96, color: REDT }); label(800, 990, 'QUEDA', { size: 34, color: 'rgba(255,255,255,0.7)', ls: 4 });
  // grey vehicles stopped
  [[carIcon, 210, 850], [planeIcon, 210, 1130], [truckIcon, 880, 1180]].forEach(([ic, x, y]) => { ic(x, y, 150, '#6b6b6b'); cross(x, y, 44, REDT, 9, 1); });
  ctx.save(); ctx.fillStyle = 'rgba(8,8,8,0.92)'; ctx.fillRect(60, 1360, 960, 170); ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.strokeRect(60, 1360, 960, 170); ctx.fillStyle = GOLD; ctx.fillRect(60, 1360, 10, 170); ctx.restore();
  label(540, 1415, 'LO QUE PASARÍA EN HORAS…', { size: 56, color: '#fff' });
  label(540, 1480, 'Y QUIÉN AGUANTARÍA MEJOR', { size: 50, color: GREEN });
  label(540, 1610, '¿TÚ QUÉ ECHARÍAS DE MENOS? 👇', { size: 44, color: 'rgba(255,255,255,0.85)', ls: 2 });
  finish(0);
};
