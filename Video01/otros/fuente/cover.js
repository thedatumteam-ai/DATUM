// Portada TikTok vídeo 01 (1080x1920). Zona clave dentro del recorte 3:4 (y 240–1680).
window.drawCover = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  bg(); tacticalGrid(0, 0.04);
  const p = globe(540, 1000, 430, [-80, -30, 0], { hl: { RUS: 'rgba(224,69,58,0.18)', CHN: 'rgba(224,69,58,0.18)', IRN: 'rgba(224,69,58,0.18)' } });
  PTS.forEach((q, i) => {
    const xy = p(q.ll);
    glowDot(xy[0], xy[1], 14, RED_RGB, 1); ring(xy[0], xy[1], 32, RED_RGB, 0.8, 3); ring(xy[0], xy[1], 58, RED_RGB, 0.35, 2);
    const right = q.n !== 3;
    label(xy[0] + (right ? 40 : -40), xy[1] - 40, String(q.n), { size: 64, color: GOLD, align: right ? 'left' : 'right' });
  });
  const g = ctx.createLinearGradient(0, 0, 0, 720); g.addColorStop(0, 'rgba(0,0,0,0.92)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 720);
  ctx.save(); ctx.font = '700 64px Osw'; ctx.letterSpacing = '14px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = GOLD; ctx.shadowBlur = 20; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 547, 150); ctx.restore();
  label(540, 300, 'ASÍ PODRÍA EMPEZAR', { size: 100, color: '#fff' });
  label(540, 440, 'LA 3.ª GUERRA', { size: 150, color: GOLD });
  label(540, 575, 'MUNDIAL', { size: 130, color: GOLD });
  ctx.save(); ctx.fillStyle = 'rgba(8,8,8,0.9)'; ctx.fillRect(60, 1400, 960, 170); ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.strokeRect(60, 1400, 960, 170); ctx.fillStyle = GOLD; ctx.fillRect(60, 1400, 10, 170); ctx.restore();
  label(540, 1455, 'LOS 4 ESCENARIOS QUE MÁS', { size: 52, color: '#fff' });
  label(540, 1520, 'PREOCUPAN A 600 EXPERTOS', { size: 52, color: GOLD });
  label(540, 1640, 'EL Nº 1 YA ESTÁ PASANDO 👀', { size: 54, color: '#fff' });
  finish(0);
};
