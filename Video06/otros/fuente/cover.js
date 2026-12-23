// Portada vídeo 06 (1080x1920). Zona clave dentro del recorte 3:4 (y 240–1680).
window.drawCover = function () {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  bgBase(0);
  alpha(0.35, () => { ctx.save(); ctx.translate(540, 1180); ctx.fillStyle = 'rgba(212,175,55,0.2)'; for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-50, -900); ctx.lineTo(50, -900); ctx.closePath(); ctx.fill(); } ctx.restore(); });
  ctx.save(); ctx.font = '700 64px Osw'; ctx.letterSpacing = '14px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = GOLD; ctx.shadowBlur = 20; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 547, 150); ctx.restore();
  label(540, 300, '¿QUÉ ES EL', { size: 110, color: '#fff' });
  ctx.save(); ctx.shadowColor = GOLD; ctx.shadowBlur = 40; label(540, 440, 'CAPITALISMO?', { size: 160, color: GOLD }); ctx.restore();
  label(540, 570, 'Y EN QUÉ SE DIFERENCIA DEL', { size: 46, color: 'rgba(255,255,255,0.85)', ls: 2 });
  label(330, 650, 'SOCIALISMO', { size: 72, color: ORG }); label(760, 650, 'COMUNISMO', { size: 72, color: REDT });
  // three bakeries: private gold, state grey
  bakery(540, 1240, 520, { steam: 0.7, sign: 'TU PANADERÍA' });
  person(210, 1240, 170, GOLD, { chef: true });
  ctx.save(); ctx.translate(910, 1240); bakery(0, 0, 250, { style: 'grey', stamp: 1, breads: 1 }); ctx.restore();
  priceTag(700, 780, '1,20 €', GOLD, 0.9);
  ctx.save(); ctx.fillStyle = 'rgba(8,8,8,0.92)'; ctx.fillRect(60, 1330, 960, 170); ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.strokeRect(60, 1330, 960, 170); ctx.fillStyle = GOLD; ctx.fillRect(60, 1330, 10, 170); ctx.restore();
  label(540, 1385, 'EXPLICADO CON UNA PANADERÍA', { size: 56, color: '#fff' });
  label(540, 1450, 'EN 2 MINUTOS', { size: 52, color: GOLD });
  ruler(99, 1600, 1, [], { labSize: 36, labDy: 40 });
  finish(0);
};
