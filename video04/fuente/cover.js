// Portada TikTok vídeo 04 (1080x1920). Zona clave dentro del recorte 3:4 (y 240–1680).
window.drawCover = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  ctx.save(); ctx.translate(0, 60); desk(9.3, 0, 0, 1.0); ctx.restore();
  const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, 'rgba(0,0,0,0.9)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 700);
  ctx.save(); ctx.font = '700 64px Osw'; ctx.letterSpacing = '14px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = GOLD; ctx.shadowBlur = 20; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 547, 150); ctx.restore();
  label(540, 320, '¿Y SI LA IA HICIERA', { size: 104, color: '#fff' });
  label(540, 450, 'TU TRABAJO', { size: 150, color: GOLD });
  label(540, 580, 'MAÑANA?', { size: 150, color: GOLD });
  // dato
  ctx.save(); ctx.fillStyle = 'rgba(8,8,8,0.9)'; ctx.fillRect(60, 1290, 960, 220); ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.strokeRect(60, 1290, 960, 220); ctx.fillStyle = GOLD; ctx.fillRect(60, 1290, 10, 220); ctx.restore();
  label(100, 1400, '~40%', { size: 120, color: GOLD, align: 'left' });
  label(445, 1365, 'DE LOS EMPLEOS DEL MUNDO', { size: 40, color: '#fff', align: 'left' });
  label(445, 1435, 'EXPUESTOS A LA IA', { size: 52, color: GOLD, align: 'left' });
  label(540, 1600, '…PERO NO ES LO QUE CREES 👀', { size: 50, color: '#fff' });
  label(540, 1690, 'Fuente: FMI, enero 2024', { size: 24, font: 'Inter', w: 600, color: 'rgba(255,255,255,0.55)' });
  finish(0);
};
