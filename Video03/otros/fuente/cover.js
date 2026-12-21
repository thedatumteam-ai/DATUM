// Portada TikTok vídeo 03 (1080x1920). Zona clave dentro del recorte 3:4 (y 240–1680).
window.drawCover = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  const p = mapBase(0, { c: [3, 44.2], s: 1500 }, 'LU', { ES: 1, LU: 1 });
  // España también en dorado fuerte
  const path = d3.geoPath(p, ctx);
  ctx.save(); ctx.beginPath(); path(F.ESP); ctx.fillStyle = 'rgba(212,160,23,0.85)'; ctx.shadowColor = GOLD; ctx.shadowBlur = 40; ctx.fill(); ctx.strokeStyle = '#fff3c4'; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
  const es = p(d3.geoCentroid(F.ESP)), lu = p([6.13, 49.7]);
  ring(lu[0], lu[1], 40, GOLD_RGB, 0.9, 4); ring(lu[0], lu[1], 85, GOLD_RGB, 0.45, 3);
  // flecha España -> Luxemburgo
  ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 7; ctx.setLineDash([22, 14]); ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 12;
  const c = [(es[0] + lu[0]) / 2 - 120, (es[1] + lu[1]) / 2 - 60];
  ctx.beginPath(); ctx.moveTo(es[0], es[1]); ctx.quadraticCurveTo(c[0], c[1], lu[0] - 30, lu[1] + 40); ctx.stroke(); ctx.restore();
  // titular
  label(540, 330, '¿CUÁNTO COBRARÍAS', { size: 104, color: '#fff' });
  label(540, 460, 'EN OTRO PAÍS?', { size: 140, color: GOLD });
  label(540, 570, 'MISMO TRABAJO · SALARIO MÍNIMO', { size: 38, color: 'rgba(255,255,255,0.8)', ls: 4 });
  // tarjetas
  function card(x, y, code, name, val, gold) {
    ctx.save(); ctx.fillStyle = 'rgba(8,8,8,0.86)'; ctx.fillRect(x, y, 470, 230); ctx.strokeStyle = gold ? GOLD : 'rgba(255,255,255,0.35)'; ctx.lineWidth = gold ? 4 : 2; ctx.strokeRect(x, y, 470, 230); ctx.restore();
    flagImg(code, x + 30, y + 30, 120, 1);
    label(x + 175, y + 70, name, { size: 44, color: '#fff', align: 'left' });
    label(x + 30, y + 168, val, { size: 96, color: gold ? GOLD : '#fff', align: 'left' });
    ctx.save(); ctx.font = '700 96px Osw'; const w = ctx.measureText(val).width; ctx.restore();
    label(x + 40 + w, y + 185, '/MES', { size: 30, color: 'rgba(255,255,255,0.7)', align: 'left' });
  }
  card(40, 1350, 'ES', 'ESPAÑA', '1.425 €', false);
  card(570, 1350, 'LU', 'LUXEMBURGO', '2.771 €', true);
  // sello x2
  ctx.save(); ctx.translate(540, 1345); ctx.rotate(-0.08); ctx.fillStyle = GOLD; ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 20; ctx.fillRect(-170, -48, 340, 96); ctx.restore();
  ctx.save(); ctx.translate(540, 1345); ctx.rotate(-0.08); label(0, 2, 'CASI EL DOBLE', { size: 54, color: '#0A0A0A' }); ctx.restore();
  label(540, 1650, '…PERO ESPERA AL FINAL 👀', { size: 50, color: '#fff' });
  // marca
  ctx.save(); ctx.font = '700 64px Osw'; ctx.letterSpacing = '14px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = GOLD; ctx.shadowBlur = 20; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 547, 150); ctx.restore();
  label(540, 1740, 'Fuente: Eurostat, julio 2026', { size: 24, font: 'Inter', w: 600, color: 'rgba(255,255,255,0.55)' });
  finish(0);
};
