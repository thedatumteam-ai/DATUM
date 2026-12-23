// ---------- Vídeo 06 · ¿Qué es el capitalismo? Explicado con una panadería ----------
const FL = {};
window.READY = Promise.all(['us', 'cu', 'kp', 'se', 'dk', 'es', 'fr', 'cn'].map(c => new Promise(r => { const im = new Image(); im.onload = () => { FL[c] = im; r(); }; im.onerror = r; im.src = 'flags/' + c + '.svg'; })));
const RED2 = '#C0392B', REDT = '#ff8a7a', ORG = '#E8862E', BLUE = '#6FB7FF', GREY = '#8a8a8a';
const WT = TL.map(s => {
  const toks = s.d.split(/\s+/).map(w => w.replace(/^\*/, '').replace(/\*/g, ''));
  const wts = toks.map(w => (SPOKEN[w] || w).replace(/[^\wáéíóúñü ]/gi, '').length + 2.5);
  const tot = wts.reduce((a, b) => a + b, 0); let acc = 0;
  return toks.map((w, i) => { const t = s.t0 + (s.t1 - s.t0) * acc / tot; acc += wts[i]; return { w, t }; });
});
const wordT = (i, prefix) => (WT[i].find(o => o.w.replace(/^[¿¡]/, '').toLowerCase().startsWith(prefix.toLowerCase())) || WT[i][0]).t;
const T0 = i => TL[i].t0, T1 = i => TL[i].t1;
const win = (t, a, b, f = 0.35) => eo(Math.min((t - a) / f, (b - t) / f));
const pop = (t, a, d = 0.35) => eo((t - a) / d);
const back = k => { k = clamp(k); const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };

// ---------- primitives ----------
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function check(x, y, s, col, lw = 7) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - s, y); ctx.lineTo(x - s * 0.3, y + s * 0.7); ctx.lineTo(x + s, y - s * 0.7); ctx.stroke(); ctx.restore(); }
function cross(x, y, s, col, lw = 10, k = 1) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); const a = clamp(k * 2), b = clamp(k * 2 - 1); ctx.moveTo(x - s, y - s); ctx.lineTo(x - s + 2 * s * a, y - s + 2 * s * a); if (b > 0) { ctx.moveTo(x + s, y - s); ctx.lineTo(x + s - 2 * s * b, y - s + 2 * s * b); } ctx.stroke(); ctx.restore(); }
function star(x, y, r, col, rot = 0) { ctx.save(); ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + rot + i * Math.PI / 5, rad = i % 2 ? r * 0.42 : r; ctx.lineTo(x + rad * Math.cos(a), y + rad * Math.sin(a)); } ctx.closePath(); ctx.fill(); ctx.restore(); }
function alpha(a, fn) { if (a <= 0.003) return; ctx.save(); ctx.globalAlpha *= clamp(a); fn(); ctx.restore(); }
function scaled(x, y, s, fn) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fn(); ctx.restore(); }
function bgBase(t, tint = '#0A0A0A') { ctx.fillStyle = tint; ctx.fillRect(0, 0, W, H); tacticalGrid(t, 0.035); const g = ctx.createRadialGradient(540, 950, 100, 540, 950, 1000); g.addColorStop(0, 'rgba(212,175,55,0.07)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function src(txt, y) { label(1030, y, txt, { size: 22, font: 'Inter', w: 600, color: 'rgba(255,255,255,0.5)', align: 'right' }); }
function flag(code, x, y, w, k = 1) {
  const im = FL[code]; if (!im || k <= 0) return; const h = w * 0.75;
  ctx.save(); ctx.globalAlpha *= clamp(k * 1.5); const s = lerp(1.35, 1, eo(k));
  ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 20; ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.shadowBlur = 0;
  ctx.strokeStyle = `rgba(${GOLD_RGB},0.9)`; ctx.lineWidth = 3; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.restore();
}
function ussrFlag(x, y, w, k = 1) {
  if (k <= 0) return; const h = w * 0.5; ctx.save(); ctx.globalAlpha *= clamp(k * 1.5); const s = lerp(1.35, 1, eo(k)); ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s);
  ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 20; ctx.fillStyle = '#CC0000'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.shadowBlur = 0;
  star(-w / 2 + w * 0.17, -h / 2 + h * 0.16, w * 0.045, '#FFD700');
  ctx.fillStyle = '#FFD700'; ctx.font = `${w * 0.2}px "DejaVu Sans"`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('☭', -w / 2 + w * 0.17, -h / 2 + h * 0.48);
  ctx.strokeStyle = `rgba(${GOLD_RGB},0.9)`; ctx.lineWidth = 3; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.restore();
}

// ---------- the bakery ----------
const BK = {
  gold: { wall: '#2a2418', trim: '#D4AF37', aw1: '#D4AF37', aw2: '#1a1a1a', sign: '#D4AF37', signT: '#0A0A0A', glass: 'rgba(255,214,120,0.30)' },
  grey: { wall: '#222', trim: '#777', aw1: '#6a6a6a', aw2: '#2a2a2a', sign: '#5a5a5a', signT: '#cfcfcf', glass: 'rgba(160,160,160,0.12)' },
};
function bread(x, y, s, a = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
  const g = ctx.createLinearGradient(0, -14, 0, 14); g.addColorStop(0, '#f0c070'); g.addColorStop(1, '#b07028');
  ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, 40, 14, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(255,240,200,0.75)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 13 - 5, -7); ctx.lineTo(i * 13 + 5, 5); ctx.stroke(); }
  ctx.restore();
}
// x = centre, y = bottom (ground), w = width
function bakery(x, y, w, o = {}) {
  const st = BK[o.style || 'gold'], h = w * 0.78, x0 = x - w / 2, top = y - h;
  ctx.save();
  // shadow / glow
  ctx.save(); ctx.shadowColor = o.style === 'grey' ? 'rgba(0,0,0,0.7)' : 'rgba(212,175,55,0.35)'; ctx.shadowBlur = 50; ctx.fillStyle = st.wall; ctx.fillRect(x0, top + h * 0.22, w, h * 0.78); ctx.restore();
  ctx.strokeStyle = st.trim; ctx.lineWidth = Math.max(2, w * 0.008); ctx.strokeRect(x0, top + h * 0.22, w, h * 0.78);
  // window
  const wx = x0 + w * 0.08, wy = top + h * 0.42, ww = w * 0.5, wh = h * 0.38;
  ctx.fillStyle = st.glass; ctx.fillRect(wx, wy, ww, wh); ctx.strokeRect(wx, wy, ww, wh);
  ctx.fillStyle = st.trim; ctx.fillRect(wx, wy + wh * 0.62, ww, w * 0.006);
  const nb = o.breads == null ? 3 : o.breads;
  for (let i = 0; i < nb; i++) bread(wx + ww * (0.2 + i * 0.3), wy + wh * 0.5, w / 520, 0);
  if (o.stale) { ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(wx, wy, ww, wh); }
  // door
  const dx = x0 + w * 0.66, dw = w * 0.25, dy = top + h * 0.38;
  ctx.fillStyle = o.style === 'grey' ? '#1a1a1a' : '#3a2e18'; ctx.fillRect(dx, dy, dw, y - dy); ctx.strokeRect(dx, dy, dw, y - dy);
  ctx.fillStyle = st.trim; ctx.beginPath(); ctx.arc(dx + dw * 0.8, dy + (y - dy) * 0.55, w * 0.012, 0, 7); ctx.fill();
  // awning (scalloped)
  const ay = top + h * 0.22, ah = h * 0.14, n = 8, sw = w * 1.06 / n, ax = x - w * 0.53;
  for (let i = 0; i < n; i++) { ctx.fillStyle = i % 2 ? st.aw2 : st.aw1; ctx.beginPath(); ctx.moveTo(ax + i * sw, ay); ctx.lineTo(ax + (i + 1) * sw, ay); ctx.lineTo(ax + (i + 1) * sw, ay + ah); ctx.arc(ax + (i + 0.5) * sw, ay + ah, sw / 2, 0, Math.PI); ctx.closePath(); ctx.fill(); }
  ctx.strokeStyle = st.trim; ctx.lineWidth = 2; ctx.strokeRect(ax, ay, w * 1.06, ah);
  // sign
  const sy = top, sh = h * 0.18; ctx.fillStyle = st.sign; rr(x - w * 0.36, sy, w * 0.72, sh, sh * 0.25); ctx.fill();
  ctx.fillStyle = st.signT; ctx.font = `700 ${sh * 0.62}px Osw`; ctx.letterSpacing = (w * 0.008) + 'px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.sign || 'PANADERÍA', x + w * 0.004, sy + sh * 0.54); ctx.letterSpacing = '0px';
  ctx.restore();
  // stamp
  if (o.stamp > 0) {
    const k = o.stamp; ctx.save(); ctx.translate(x - w * 0.05, top + h * 0.6); ctx.rotate(-0.22); const s = lerp(2.2, 1, eo(k)); ctx.scale(s, s); ctx.globalAlpha *= clamp(k * 2);
    ctx.strokeStyle = '#E0453A'; ctx.lineWidth = w * 0.02; rr(-w * 0.34, -w * 0.09, w * 0.68, w * 0.18, w * 0.02); ctx.stroke();
    ctx.fillStyle = '#E0453A'; ctx.font = `700 ${w * 0.12}px Osw`; ctx.letterSpacing = (w * 0.012) + 'px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.stampText || 'ESTADO', w * 0.006, w * 0.008); ctx.letterSpacing = '0px'; ctx.restore();
  }
  // steam
  if (o.steam) { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = w * 0.012; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const sx = x - w * 0.2 + i * w * 0.2, ph = o.steam * 2 + i; ctx.beginPath(); for (let j = 0; j <= 20; j++) { const u = j / 20; const yy = top - 10 - u * w * 0.25; const xx = sx + Math.sin(u * 6 + ph * 2) * w * 0.03; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.globalAlpha = 0.6; ctx.stroke(); } ctx.restore(); }
}
function person(x, y, s, col = '#ddd', o = {}) { // y = feet
  ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100); ctx.fillStyle = col;
  ctx.beginPath(); ctx.arc(0, -78, 17, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(-24, -40); ctx.quadraticCurveTo(-24, -56, 0, -56); ctx.quadraticCurveTo(24, -56, 24, -40); ctx.lineTo(24, 0); ctx.closePath(); ctx.fill();
  if (o.chef) { ctx.fillStyle = '#fff'; ctx.fillRect(-14, -104, 28, 12); ctx.beginPath(); ctx.arc(-9, -108, 9, 0, 7); ctx.arc(9, -108, 9, 0, 7); ctx.arc(0, -114, 10, 0, 7); ctx.fill(); }
  if (o.cane) { ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(34, 0); ctx.lineTo(34, -48); ctx.arc(26, -48, 8, 0, Math.PI, true); ctx.stroke(); }
  ctx.restore();
}
function coin(x, y, r, a = 1) { ctx.save(); ctx.globalAlpha *= a; const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, '#f8e39a'); g.addColorStop(1, '#a8852a'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(80,55,0,0.6)'; ctx.lineWidth = r * 0.12; ctx.beginPath(); ctx.arc(x, y, r * 0.78, 0, 7); ctx.stroke(); ctx.fillStyle = 'rgba(80,55,0,0.85)'; ctx.font = `700 ${r * 1.1}px Osw`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('€', x, y + r * 0.05); ctx.restore(); }
function coinStack(x, y, n, r) { for (let i = 0; i < n; i++) { ctx.save(); const yy = y - i * r * 0.42; ctx.fillStyle = '#8a6a1a'; ctx.beginPath(); ctx.ellipse(x, yy + r * 0.15, r, r * 0.38, 0, 0, 7); ctx.fill(); const g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, '#b8952e'); g.addColorStop(0.5, '#f4dc8a'); g.addColorStop(1, '#a8852a'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, yy, r, r * 0.38, 0, 0, 7); ctx.fill(); ctx.restore(); } }
function priceTag(x, y, txt, col = GOLD, s = 1, txtCol = '#0A0A0A') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.08); ctx.fillStyle = col; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16;
  ctx.beginPath(); ctx.moveTo(-90, -40); ctx.lineTo(70, -40); ctx.lineTo(105, 0); ctx.lineTo(70, 40); ctx.lineTo(-90, 40); ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0;
  ctx.fillStyle = '#0A0A0A'; ctx.beginPath(); ctx.arc(72, 0, 7, 0, 7); ctx.fill();
  ctx.fillStyle = txtCol; ctx.font = '700 52px Osw'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, -12, 2); ctx.restore();
}
// icons (centre, size ~100 units)
function factoryIcon(x, y, s, col) { scaled(x, y, s / 100, () => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-50, 40); ctx.lineTo(-50, -5); ctx.lineTo(-25, -20); ctx.lineTo(-25, -5); ctx.lineTo(0, -20); ctx.lineTo(0, -5); ctx.lineTo(25, -20); ctx.lineTo(25, 40); ctx.closePath(); ctx.fill(); ctx.fillRect(30, -45, 16, 85); ctx.fillStyle = '#0A0A0A'; for (let i = 0; i < 3; i++) ctx.fillRect(-42 + i * 22, 12, 12, 12); }); }
function bankIcon(x, y, s, col) { scaled(x, y, s / 100, () => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-50, -18); ctx.lineTo(0, -48); ctx.lineTo(50, -18); ctx.closePath(); ctx.fill(); ctx.fillRect(-50, 32, 100, 10); ctx.fillRect(-46, -14, 92, 8); for (let i = 0; i < 4; i++) ctx.fillRect(-40 + i * 25, -4, 12, 34); }); }
function powerIcon(x, y, s, col) { scaled(x, y, s / 100, () => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-14, -50); ctx.lineTo(22, -50); ctx.lineTo(4, -8); ctx.lineTo(26, -8); ctx.lineTo(-18, 50); ctx.lineTo(-6, 4); ctx.lineTo(-28, 4); ctx.closePath(); ctx.fill(); }); }
function hospitalIcon(x, y, s, col) { scaled(x, y, s / 100, () => { ctx.fillStyle = col; rr(-45, -45, 90, 90, 14); ctx.fill(); ctx.fillStyle = '#0A0A0A'; ctx.fillRect(-10, -30, 20, 60); ctx.fillRect(-30, -10, 60, 20); }); }
function schoolIcon(x, y, s, col) { scaled(x, y, s / 100, () => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-55, -10); ctx.lineTo(0, -38); ctx.lineTo(55, -10); ctx.lineTo(0, 18); ctx.closePath(); ctx.fill(); ctx.fillRect(-30, 4, 60, 30); ctx.fillRect(44, -10, 5, 40); ctx.beginPath(); ctx.arc(46, 34, 7, 0, 7); ctx.fill(); }); }
function bulbIcon(x, y, s, col) { scaled(x, y, s / 100, () => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, -12, 32, 0.75 * Math.PI, 0.25 * Math.PI); ctx.lineTo(14, 26); ctx.lineTo(-14, 26); ctx.closePath(); ctx.fill(); ctx.fillRect(-13, 30, 26, 7); ctx.fillRect(-10, 40, 20, 6); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 5; i++) { const a = -Math.PI * (0.1 + i * 0.2); ctx.beginPath(); ctx.moveTo(Math.cos(a) * 44, -12 + Math.sin(a) * 44); ctx.lineTo(Math.cos(a) * 56, -12 + Math.sin(a) * 56); ctx.stroke(); } }); }
function lockIcon(x, y, s, col) { scaled(x, y, s / 100, () => { ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, -15, 26, Math.PI, 0); ctx.lineTo(26, 5); ctx.moveTo(-26, 5); ctx.lineTo(-26, -15); ctx.stroke(); ctx.fillStyle = col; rr(-42, 0, 84, 62, 10); ctx.fill(); ctx.fillStyle = '#0A0A0A'; ctx.beginPath(); ctx.arc(0, 24, 9, 0, 7); ctx.fill(); ctx.fillRect(-4, 26, 8, 20); }); }
function piggy(x, y, s, col) { scaled(x, y, s / 100, () => { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 60, 44, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(58, -2, 14, 18, 0, 0, 7); ctx.fill(); ctx.fillRect(-40, 30, 16, 26); ctx.fillRect(20, 30, 16, 26); ctx.beginPath(); ctx.moveTo(-20, -40); ctx.lineTo(-6, -62); ctx.lineTo(4, -40); ctx.fill(); ctx.fillStyle = '#0A0A0A'; ctx.fillRect(-18, -38, 36, 7); ctx.beginPath(); ctx.arc(20, -12, 5, 0, 7); ctx.fill(); }); }

// ---------- the 2 cards (¿DE QUIÉN ES? / ¿QUIÉN DECIDE?) ----------
function cards(t, a, own, dec) {
  if (a <= 0) return;
  [[own, '¿DE QUIÉN ES?', 40], [dec, '¿QUIÉN DECIDE?', 550]].forEach(([ans, q, x]) => {
    alpha(a, () => {
      ctx.fillStyle = 'rgba(10,10,10,0.9)'; rr(x, 240, 490, 170, 16); ctx.fill(); ctx.strokeStyle = `rgba(${GOLD_RGB},0.55)`; ctx.lineWidth = 2; ctx.stroke();
      label(x + 245, 280, q, { size: 34, color: GOLD, ls: 2 });
      if (ans && ans.txt) {
        const k = pop(t, ans.t, 0.3); const sy = lerp(0, 1, back(k));
        ctx.save(); ctx.translate(x + 245, 355); ctx.scale(1, Math.max(0.01, sy)); label(0, 0, ans.txt, { size: ans.size || 62, color: ans.col || '#fff', a: k }); ctx.restore();
      } else label(x + 245, 355, '?', { size: 70, color: 'rgba(255,255,255,0.35)' });
    });
  });
}
function title(t, txt, col, at, y = 488) { const k = pop(t, at, 0.4); if (k <= 0) return; ctx.save(); ctx.translate(540, y); const s = lerp(1.3, 1, eo(k)); ctx.scale(s, s); label(0, 0, txt, { size: 80, color: col, a: k, ls: 4 }); ctx.restore(); }

// ---------- spectrum ruler MERCADO <-> ESTADO ----------
function ruler(t, y, k, marks = [], o = {}) {
  if (k <= 0) return; const x0 = 120, x1 = 960, len = (x1 - x0) * eio(k);
  alpha(Math.min(1, k * 2), () => {
    const g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, GOLD); g.addColorStop(0.5, ORG); g.addColorStop(1, RED2);
    ctx.fillStyle = 'rgba(255,255,255,0.08)'; rr(x0, y - 8, x1 - x0, 16, 8); ctx.fill(); ctx.fillStyle = g; rr(x0, y - 8, len, 16, 8); ctx.fill();
    label(x0, y - (o.labDy || 52), 'MERCADO', { size: o.labSize || 40, color: GOLD, align: 'left', ls: 2 });
    label(x1, y - (o.labDy || 52), 'ESTADO', { size: o.labSize || 40, color: REDT, align: 'right', ls: 2 });
    marks.forEach(m => { const mk = pop(t, m.t, 0.35); if (mk <= 0) return; const x = lerp(x0, x1, m.p); alpha(mk, () => {
      ctx.fillStyle = m.col; ctx.beginPath(); ctx.moveTo(x, y + 14); ctx.lineTo(x - 13, y + 34); ctx.lineTo(x + 13, y + 34); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(x, y, 13 * back(mk), 0, 7); ctx.fill(); ctx.strokeStyle = '#0A0A0A'; ctx.lineWidth = 3; ctx.stroke();
      if (m.txt) label(x, y + 62, m.txt, { size: m.size || 30, color: m.col }); }); });
  });
}

// ---------- maps ----------
function worldMap(t, cam, style) {
  const p = d3.geoMercator().scale(cam.s).translate([540, cam.y || 950]).center(cam.c);
  const path = d3.geoPath(p, ctx); ctx.save(); ctx.lineJoin = 'round';
  ctx.beginPath(); path(GRAT15); ctx.strokeStyle = `rgba(${GOLD_RGB},0.06)`; ctx.lineWidth = 1; ctx.stroke();
  for (const f of FEATS) { const st = style(f.properties.a3) || {}; ctx.beginPath(); path(f); ctx.fillStyle = '#181818'; ctx.fill();
    if (st.fill) { ctx.save(); ctx.fillStyle = st.fill; if (st.glow) { ctx.shadowColor = st.glow; ctx.shadowBlur = 35; } ctx.fill(); ctx.restore(); }
    ctx.strokeStyle = st.stroke || 'rgba(255,255,255,0.22)'; ctx.lineWidth = st.lw || 0.9; ctx.stroke(); }
  ctx.restore(); return p;
}
function vignette() { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(0,0,0,0.85)'); g.addColorStop(0.27, 'rgba(0,0,0,0.0)'); g.addColorStop(0.68, 'rgba(0,0,0,0)'); g.addColorStop(0.8, 'rgba(0,0,0,0.85)'); g.addColorStop(1, 'rgba(0,0,0,0.95)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
const USSR = new Set(['RUS', 'UKR', 'BLR', 'KAZ', 'UZB', 'TKM', 'KGZ', 'TJK', 'GEO', 'ARM', 'AZE', 'MDA', 'LTU', 'LVA', 'EST']);

const S = {};
// ============ HOOK ============
S.hook = (t, lt) => {
  bgBase(t);
  const tP = wordT(2, 'panadería'), out = eio((t - tP + 0.5) / 0.6);
  const words = [[wordT(0, 'capitalismo'), 'CAPITALISMO', GOLD, 700], [wordT(1, 'socialismo'), 'SOCIALISMO', ORG, 860], [wordT(1, 'comunismo'), 'COMUNISMO', REDT, 1020]];
  words.forEach(([ts, w, col, y], i) => {
    const k = pop(t, ts - 0.1, 0.3); if (k <= 0) return; const sh = (1 - clamp((t - ts) / 0.3)) * 14 * Math.sin(t * 90);
    ctx.save(); ctx.translate(540 + sh, lerp(y, 300 + i * 70, out)); const s = lerp(1.7, 1, back(k)) * lerp(1, 0.42, out); ctx.scale(s, s);
    ctx.shadowColor = col; ctx.shadowBlur = 30 * (1 - out); label(0, 0, w, { size: 130, color: col, a: k * lerp(1, 0.9, out), ls: 6 }); ctx.restore();
  });
  if (t > words[1][0] && t < tP) { const k = pop(t, words[2][0] + 0.4, 0.3); label(540, 1180, '¿EN QUÉ SE DIFERENCIAN?', { size: 46, color: 'rgba(255,255,255,0.8)', a: k * (1 - out), ls: 3 }); }
  if (t > tP - 0.3) {
    const k = pop(t, tP - 0.3, 0.6);
    ctx.save(); ctx.translate(540, 1300); ctx.scale(back(k), back(k)); bakery(0, 0, 560, { steam: t }); ctx.restore();
    // rays
    alpha(k * 0.25, () => { ctx.save(); ctx.translate(540, 1000); ctx.rotate(t * 0.15); ctx.fillStyle = 'rgba(212,175,55,0.18)'; for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-40, -700); ctx.lineTo(40, -700); ctx.closePath(); ctx.fill(); } ctx.restore(); });
    ctx.save(); ctx.translate(540, 1300); ctx.scale(back(k), back(k)); bakery(0, 0, 560, { steam: t }); ctx.restore();
    label(540, 560, 'EXPLICADO CON', { size: 48, color: '#fff', a: pop(t, tP, 0.3), ls: 6 });
    label(540, 640, 'UNA PANADERÍA', { size: 96, color: GOLD, a: pop(t, tP + 0.1, 0.3), ls: 4 });
  }
};

// ============ Q: the two questions ============
S.q = (t, lt) => {
  bgBase(t);
  const t1 = wordT(4, 'quién'), t2 = wordT(5, 'decide'), tR = T0(6);
  cards(t, eo(lt / 0.4), null, null);
  // highlight each card
  [[t1, 40], [t2, 550]].forEach(([ts, x]) => { const k = win(t, ts - 0.1, ts + 1.6, 0.3); if (k > 0) alpha(k, () => { ctx.strokeStyle = GOLD; ctx.lineWidth = 6; ctx.shadowColor = GOLD; ctx.shadowBlur = 25; rr(x, 240, 490, 170, 16); ctx.stroke(); }); });
  const up = eio((t - tR + 0.2) / 0.6);
  const by = lerp(1250, 1080, up), bw = lerp(460, 380, up);
  bakery(540, by, bw, { steam: t });
  label(540, 540, 'TODA ECONOMÍA RESPONDE A', { size: 44, color: '#fff', a: pop(t, T0(3), 0.3) * (1 - up), ls: 3 });
  label(540, 610, '2 PREGUNTAS', { size: 90, color: GOLD, a: pop(t, wordT(3, 'dos'), 0.3) * (1 - up) });
  if (t > t1) { const k = pop(t, t1, 0.4) * win(t, t1, tR + 0.2, 0.3); alpha(k, () => { const bob = Math.sin(t * 4) * 8; label(540, by - bw * 0.78 - 110 + bob, '?', { size: 170, color: GOLD }); person(540 - bw * 0.62, by, 150, 'rgba(255,255,255,0.35)'); label(540 - bw * 0.62, by - 175, '?', { size: 60, color: '#fff' }); }); }
  if (t > t2) { const k = pop(t, t2, 0.4) * win(t, t2, tR + 0.3, 0.3); alpha(k, () => { for (let i = 0; i < 4; i++) bread(540 + bw * 0.75 + (i % 2) * 70, by - 40 - Math.floor(i / 2) * 36, 1, 0.1); priceTag(540 + bw * 0.78, by - bw * 0.62, '? €', GOLD, 0.9); }); }
  ruler(t, 1330, eio((t - tR) / 0.8), [{ t: tR + 0.4, p: 0.08, txt: 'CAPITALISMO', col: GOLD, size: 28 }, { t: tR + 0.7, p: 0.6, txt: 'SOCIALISMO', col: ORG, size: 28 }, { t: tR + 1.0, p: 0.95, txt: 'COMUNISMO', col: REDT, size: 28 }], { labSize: 34, labDy: 40 });
};

// ============ CAPITALISM ============
S.cap = (t, lt) => {
  bgBase(t);
  const tT = wordT(7, 'tuya'), tM = wordT(10, 'mercado');
  const pB = T0(10) - 0.15, pC = T0(11) - 0.15, pD = T0(13) - 0.15;
  if (t > pD) {
    const k = pop(t, pD, 0.6);
    worldMap(t, { c: [-98, 40], s: 1000 * (1 + 0.04 * (t - pD)), y: 980 }, a3 => a3 === 'USA' ? { fill: `rgba(212,160,23,${0.9 * k})`, glow: GOLD, stroke: '#fff3c4', lw: 2 } : null);
    vignette(); flag('us', 90, 1120, 150, pop(t, wordT(13, 'estados'), 0.35));
    label(270, 1150, 'EJEMPLO', { size: 34, color: 'rgba(255,255,255,0.7)', align: 'left', a: pop(t, wordT(13, 'ejemplo'), 0.3), ls: 3 });
    label(270, 1205, 'MÁS CONOCIDO', { size: 52, color: GOLD, align: 'left', a: pop(t, wordT(13, 'ejemplo'), 0.3) });
  }
  cards(t, 1, { t: tT, txt: 'TUYA', col: GOLD }, { t: tM, txt: 'EL MERCADO', col: GOLD });
  title(t, 'CAPITALISMO', GOLD, T0(7) - 0.1);
  // ---- A: your bakery, price, competitor
  const aA = win(t, T0(7) - 0.2, pB, 0.35);
  if (aA > 0) alpha(aA, () => {
    const t9 = T0(9), tC = wordT(9, 'compra'), tNo = wordT(9, 'no,'), tEnf = wordT(9, 'enfrente');
    const sl = eio((t - t9 + 0.1) / 0.7);
    const x = lerp(540, 290, sl), w = lerp(440, 360, sl), y = 1140;
    bakery(x, y, w, { steam: t, sign: 'TU PANADERÍA' });
    person(x - w * 0.62, y, 150, GOLD, { chef: true });
    // price & earnings
    const tPr = wordT(8, 'precio'), tG = wordT(8, 'ganas');
    let price = '1,20 €'; if (t > tNo + 0.2) price = '0,99 €';
    if (t > tPr) { const k = pop(t, tPr, 0.35); priceTag(x + w * 0.2, y - w * 0.95, price, t > tNo + 0.2 && t < tNo + 0.6 ? '#fff' : GOLD, back(k) * lerp(1, 0.85, sl)); }
    if (t > tG) { for (let i = 0; i < 6; i++) { const u = clamp((t - tG - i * 0.12) / 0.6); if (u <= 0) continue; const cx = lerp(x, x + w * 0.62, u), cy = y - 60 - Math.sin(u * Math.PI) * 160 - u * 40; coin(cx, cy, 18, 1 - clamp((u - 0.9) * 10) * 0); }
      const n = Math.min(6, Math.floor((t - tG) / 0.12)); coinStack(x + w * 0.62, y - 20, Math.max(0, n), 26 * lerp(1, 0.8, sl)); }
    // competitor
    if (t > t9) {
      const k = pop(t, t9 + 0.2, 0.5); ctx.save(); ctx.translate(790, y); ctx.scale(back(k), back(k)); bakery(0, 0, 360, { sign: 'LA DE ENFRENTE' }); ctx.restore();
      if (t > t9 + 0.4) priceTag(830, y - 340, t > tNo + 0.2 ? '0,95 €' : '1,10 €', '#ddd', 0.85);
      // customers
      for (let i = 0; i < 9; i++) {
        const base = 380 + i * 40 + Math.sin(i * 3.1) * 10; let tx = base;
        const mL = eio((t - tC - i * 0.05) / 0.8), mR = eio((t - tNo - 0.1 - i * 0.06) / 0.9);
        const goR = i % 3 !== 0; // most switch to the cheaper one
        tx = lerp(base, 200 + i * 22, mL); if (goR) tx = lerp(tx, 700 + i * 22, mR);
        const walk = Math.abs(Math.sin(t * 9 + i)) * 6 * ((mL > 0 && mL < 1) || (mR > 0 && mR < 1 && goR) ? 1 : 0);
        person(tx, 1320 - walk, 70, 'rgba(255,255,255,0.85)');
      }
      if (t > tEnf - 0.3) { const k2 = pop(t, tEnf - 0.3, 0.3); alpha(k2, () => { ctx.fillStyle = 'rgba(10,10,10,0.9)'; rr(330, 560, 420, 76, 12); ctx.fill(); ctx.strokeStyle = GOLD; ctx.lineWidth = 2; ctx.stroke(); }); label(540, 600, 'COMPETENCIA', { size: 52, color: GOLD, a: k2, ls: 4 }); }
    }
    if (t > tT && t < t9 + 0.2) label(x, y + 60, 'ES TUYA', { size: 44, color: GOLD, a: pop(t, tT, 0.3) * (1 - sl) });
  });
  // ---- B: supply & demand
  const aB = win(t, pB, pC, 0.35);
  if (aB > 0) alpha(aB, () => {
    const x0 = 170, x1 = 930, y0 = 1320, y1 = 640; const tO = wordT(10, 'oferta'), tDm = wordT(10, 'demanda'), tDc = wordT(10, 'deciden');
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, y1 - 20); ctx.lineTo(x0, y0); ctx.lineTo(x1 + 20, y0); ctx.stroke();
    label(x0 - 10, y1 - 50, 'PRECIO', { size: 32, color: 'rgba(255,255,255,0.7)', align: 'left' }); label(x1 + 10, y0 + 40, 'CANTIDAD DE PAN', { size: 30, color: 'rgba(255,255,255,0.7)', align: 'right' });
    const wob = Math.sin(t * 1.6) * 30 * pop(t, tDc, 0.5);
    const line = (ax, ay, bx, by, k, col, txt) => { if (k <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(lerp(ax, bx, k), lerp(ay, by, k)); ctx.stroke(); ctx.restore(); if (k > 0.9) label(bx + (txt === 'OFERTA' ? -10 : -10), by + (txt === 'OFERTA' ? -40 : 45), txt, { size: 42, color: col, align: 'right' }); };
    line(x0 + 40, y0 - 60, x1 - 30, y1 + 40, eio((t - tO) / 0.7), '#ffffff', 'OFERTA');
    line(x0 + 40, y1 + 40 + wob, x1 - 30, y0 - 60 + wob, eio((t - tDm) / 0.7), GOLD, 'DEMANDA');
    if (t > tDc - 0.2) {
      // intersection
      const a1 = [x0 + 40, y0 - 60], b1 = [x1 - 30, y1 + 40], a2 = [x0 + 40, y1 + 40 + wob], b2 = [x1 - 30, y0 - 60 + wob];
      const d = (a1[0] - b1[0]) * (a2[1] - b2[1]) - (a1[1] - b1[1]) * (a2[0] - b2[0]);
      const px = ((a1[0] * b1[1] - a1[1] * b1[0]) * (a2[0] - b2[0]) - (a1[0] - b1[0]) * (a2[0] * b2[1] - a2[1] * b2[0])) / d;
      const py = ((a1[0] * b1[1] - a1[1] * b1[0]) * (a2[1] - b2[1]) - (a1[1] - b1[1]) * (a2[0] * b2[1] - a2[1] * b2[0])) / d;
      const k = pop(t, tDc - 0.2, 0.4);
      alpha(k, () => { ctx.setLineDash([10, 10]); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, py); ctx.lineTo(px, py); ctx.lineTo(px, y0); ctx.stroke(); ctx.setLineDash([]); glowDot(px, py, 18 * back(k), GOLD_RGB, 1); });
      priceTag(px + 140, py - 70, (1 + (py - 980) / -900).toFixed(2).replace('.', ',') + ' €', GOLD, 0.8 * back(k));
    }
  });
  // ---- C: pros & cons
  const aC = win(t, pC, pD, 0.35);
  if (aC > 0) alpha(aC, () => {
    const t11 = T0(11), t12 = T0(12);
    const card = (y, ts, col, good, head, l1, draw) => { const k = pop(t, ts, 0.4); if (k <= 0) return; alpha(k, () => { ctx.save(); ctx.translate(lerp(80, 0, eo(k)), 0); ctx.fillStyle = good ? 'rgba(212,175,55,0.08)' : 'rgba(192,57,43,0.1)'; rr(60, y, 960, 330, 22); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke();
      if (good) check(130, y + 62, 24, col, 9); else cross(130, y + 62, 20, col, 9, 1);
      label(180, y + 64, head, { size: 54, color: col, align: 'left', ls: 3 }); label(100, y + 140, l1, { size: 40, color: '#fff', align: 'left' }); draw(); ctx.restore(); }); };
    card(560, t11, GOLD, true, 'LO BUENO', 'LA COMPETENCIA EMPUJA A', () => {
      label(100, 760, 'MEJORAR E INVENTAR', { size: 52, color: GOLD, align: 'left' });
      const kb = pop(t, wordT(11, 'inventar'), 0.4); bulbIcon(880, 760, 150 * back(kb), GOLD); if (kb > 0) alpha(kb * (0.5 + 0.5 * Math.sin(t * 6)), () => glowDot(880, 742, 60, GOLD_RGB, 0.4));
    });
    card(930, t12, REDT, false, 'LO MALO', 'MÁS DINERO → ACUMULA MÁS', () => {
      const n = Math.round(lerp(3, 14, eio((t - wordT(12, 'acumular')) / 1.4)));
      coinStack(780, 1210, n, 34); coinStack(900, 1210, 1, 34);
      const kf = pop(t, wordT(12, 'fuera'), 0.35);
      alpha(Math.max(0.0, kf), () => { person(200, 1230, 90, GREY); cross(200, 1170, 34, REDT, 8, kf); label(260, 1180, 'QUIEN NO PUEDE', { size: 34, color: '#fff', align: 'left' }); label(260, 1222, 'PAGAR, FUERA', { size: 34, color: REDT, align: 'left' }); });
    });
  });
};

// ============ COMMUNISM ============
S.com = (t, lt) => {
  bgBase(t, '#0c0808');
  const tE = wordT(16, 'estado'), tG = wordT(16, 'gobierno');
  const pB = T0(15) - 0.15, pC = T0(16) - 0.15, pD = T0(17) - 0.15, pE = T0(18) - 0.15, pF = T0(19) - 0.15;
  // D: map (full background)
  const aD = win(t, pD, pE, 0.4);
  if (aD > 0) alpha(aD, () => {
    const tU = wordT(17, 'unión'), tCu = wordT(17, 'cuba'), tK = wordT(17, 'corea');
    const p = worldMap(t, { c: [24, 38], s: 235, y: 940 }, a3 => {
      if (USSR.has(a3) && t > tU) return { fill: `rgba(204,0,0,${0.75 * pop(t, tU, 0.4)})`, glow: '#ff3030', stroke: '#ff9a8a', lw: 1.2 };
      if (a3 === 'CUB' && t > tCu) return { fill: 'rgba(204,0,0,0.9)', glow: '#ff3030', stroke: '#ffd0c8', lw: 2 };
      if (a3 === 'PRK' && t > tK) return { fill: 'rgba(204,0,0,0.9)', glow: '#ff3030', stroke: '#ffd0c8', lw: 2 };
    });
    vignette();
    const cu = p([-79.5, 21.6]), kp = p([127.2, 40.2]), ru = p([80, 62]);
    if (t > tCu) { ring(cu[0], cu[1], 26 + 8 * Math.sin(t * 5), '255,80,60', 0.9, 4); }
    if (t > tK) { ring(kp[0], kp[1], 22 + 8 * Math.sin(t * 5), '255,80,60', 0.9, 4); }
    ussrFlag(ru[0] - 60, ru[1] - 190, 130, pop(t, tU, 0.35)); label(ru[0] + 5, ru[1] - 105, 'URSS (1922–1991)', { size: 30, color: '#fff', a: pop(t, tU, 0.35) });
    flag('cu', Math.max(40, cu[0] - 50), cu[1] - 160, 100, pop(t, tCu, 0.35)); label(Math.max(90, cu[0]), cu[1] + 55, 'CUBA', { size: 32, color: '#fff', a: pop(t, tCu, 0.35) });
    flag('kp', kp[0] - 130, kp[1] + 40, 100, pop(t, tK, 0.35)); label(kp[0] - 110, kp[1] + 150, 'COREA DEL NORTE', { size: 30, color: '#fff', a: pop(t, tK, 0.35) });
  });
  cards(t, 1, { t: tE, txt: 'DEL ESTADO', col: REDT }, { t: tG, txt: 'EL GOBIERNO', col: REDT });
  title(t, 'COMUNISMO', REDT, T0(14) - 0.1);
  // A: red star
  const aA = win(t, T0(14) - 0.2, pB, 0.35);
  if (aA > 0) alpha(aA, () => { const k = pop(t, T0(14), 0.6); ctx.save(); ctx.shadowColor = '#ff2a2a'; ctx.shadowBlur = 60; star(540, 930, 260 * back(k), '#CC0000', t * 0.2); ctx.restore(); star(540, 930, 120 * back(k), '#FFD700', t * 0.2); });
  // B: equalising wealth
  const aB = win(t, pB, pC, 0.35);
  if (aB > 0) alpha(aB, () => {
    const tR = wordT(15, 'ricos'), tT = wordT(15, 'todos.');
    const H0 = [12, 2, 6, 1, 9, 3, 4]; const eq = eio((t - tR - 0.3) / 1.2);
    for (let i = 0; i < 7; i++) { const x = 180 + i * 120; const n = Math.round(lerp(H0[i], 5, eq)); coinStack(x, 1180, n, 34); person(x, 1300, 80, 'rgba(255,255,255,0.85)'); }
    label(540, 640, 'LA IDEA DE MARX', { size: 40, color: 'rgba(255,255,255,0.75)', ls: 4, a: pop(t, T0(15), 0.3) });
    label(540, 720, 'SIN RICOS NI POBRES', { size: 72, color: '#fff', a: pop(t, tR, 0.3) });
    label(540, 800, 'TODO ES DE TODOS', { size: 60, color: REDT, a: pop(t, tT - 0.4, 0.3) });
  });
  // C: bakeries become state-owned + plan
  const aC = win(t, pC, pD, 0.35);
  if (aC > 0) alpha(aC, () => {
    label(540, 600, 'EN LA PRÁCTICA', { size: 40, color: 'rgba(255,255,255,0.75)', ls: 4, a: pop(t, T0(16), 0.3) });
    for (let i = 0; i < 3; i++) { const sk = pop(t, tE - 0.5 + i * 0.25, 0.35); const x = 200 + i * 340;
      bakery(x, 1060, 290, { style: sk > 0.5 ? 'grey' : 'gold', stamp: sk, breads: 3 }); }
    if (t > tG - 0.1) { const k = pop(t, tG - 0.1, 0.4); alpha(k, () => { ctx.save(); ctx.translate(0, lerp(60, 0, eo(k))); ctx.fillStyle = '#e8e2cf'; rr(250, 1120, 580, 230, 12); ctx.fill(); ctx.fillStyle = '#8a7c5c'; rr(470, 1100, 140, 40, 8); ctx.fill();
      ctx.fillStyle = '#1a1a1a'; ctx.font = '700 40px Osw'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PLAN DEL GOBIERNO', 540, 1175);
      ctx.font = '500 34px Osw'; ctx.textAlign = 'left'; ctx.fillText('PAN: 1.000 BARRAS AL DÍA', 290, 1235); ctx.fillText('PRECIO: 0,10 €', 290, 1290);
      check(790, 1235, 14, '#2e7d32', 6); check(790, 1290, 14, '#2e7d32', 6); ctx.restore(); }); }
  });
  // E: no competition, no improvement
  const aE = win(t, pE, pF, 0.35);
  if (aE > 0) alpha(aE, () => {
    const tN = wordT(18, 'nadie'), tM = wordT(18, 'mejorar');
    bakery(320, 1060, 340, { style: 'grey', stamp: 1, stale: true, breads: 2 });
    alpha(pop(t, tN, 0.3), () => { for (let i = 0; i < 3; i++) { const u = ((t * 0.5 + i / 3) % 1); label(470 + u * 60, 720 - u * 120 - i * 10, 'z', { size: 40 + i * 14, color: 'rgba(255,255,255,0.7)', a: Math.sin(u * Math.PI) }); } });
    // flat line chart
    const gx = 600, gy = 1060, gw = 380, gh = 300; alpha(pop(t, tM - 0.6, 0.4), () => {
      ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(gx, gy - gh); ctx.lineTo(gx, gy); ctx.lineTo(gx + gw, gy); ctx.stroke();
      label(gx + 10, gy - gh - 30, 'MEJORAS', { size: 32, color: 'rgba(255,255,255,0.7)', align: 'left' });
      const k = eio((t - tM + 0.4) / 0.9); ctx.strokeStyle = REDT; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(gx + 10, gy - 60); ctx.lineTo(gx + 10 + (gw - 30) * k, gy - 60 - Math.sin(k * 12) * 4); ctx.stroke();
      if (k >= 1) label(gx + gw - 10, gy - 100, '= 0', { size: 56, color: REDT, align: 'right' }); });
    label(540, 1220, 'SIN COMPETENCIA,', { size: 50, color: '#fff', a: pop(t, tN, 0.3) }); label(540, 1290, 'NADIE TIENE MOTIVOS PARA MEJORAR', { size: 44, color: REDT, a: pop(t, tM - 0.3, 0.3) });
  });
  // F: shortage, queues, no freedom
  const aF = win(t, pF, 999, 0.35);
  if (aF > 0) alpha(aF, () => {
    const tS = wordT(19, 'escasez'), tCo = wordT(19, 'colas'), tL = wordT(19, 'libertades');
    const lk = pop(t, tL - 0.2, 0.4);
    alpha(1 - lk, () => {
      // empty shelf store
      ctx.fillStyle = '#1e1e1e'; ctx.fillRect(120, 640, 360, 420); ctx.strokeStyle = '#666'; ctx.lineWidth = 3; ctx.strokeRect(120, 640, 360, 420);
      for (let i = 0; i < 4; i++) { ctx.fillStyle = '#555'; ctx.fillRect(140, 720 + i * 90, 320, 8); }
      if (t < tS) for (let i = 0; i < 3; i++) bread(200 + i * 100, 705, 0.9, 0); else { const k = pop(t, tS, 0.4); alpha(1 - k, () => { for (let i = 0; i < 3; i++) bread(200 + i * 100, 705 + k * 200, 0.9, k); }); }
      label(300, 610, 'ESCASEZ', { size: 50, color: REDT, a: pop(t, tS, 0.3), ls: 4 });
      for (let i = 0; i < 9; i++) { const k = pop(t, tCo + i * 0.08, 0.3); alpha(k, () => person(540 + i * 58, 1060, 85, 'rgba(255,255,255,0.8)')); }
      label(780, 1120, 'COLAS PARA COMPRAR COMIDA', { size: 34, color: '#fff', a: pop(t, tCo, 0.3) });
    });
    if (lk > 0) { lockIcon(540, 860, 260 * back(lk), REDT); label(540, 1150, 'FALTA DE LIBERTADES', { size: 74, color: REDT, a: lk }); }
  });
};

// ============ SOCIALISM ============
S.soc = (t, lt) => {
  bgBase(t, '#0d0a06');
  const tF = wordT(21, 'fábricas'), tB = wordT(21, 'bancos'), tEn = wordT(21, 'energía'), tTo = wordT(21, 'todos'), tSt = wordT(21, 'estado'), tTr = wordT(21, 'trabajadores');
  const tPq = wordT(22, 'pequeños'), tRp = wordT(22, 'repartir'), tBa = wordT(22, 'básico');
  cards(t, 1, { t: tTo, txt: 'LO GRANDE: DE TODOS', col: ORG, size: 48 }, { t: tSt, txt: 'EL ESTADO PLANIFICA', col: ORG, size: 48 });
  title(t, 'SOCIALISMO', ORG, T0(20) - 0.1);
  // A: ruler → middle
  const aA = win(t, T0(20) - 0.2, tF - 0.15, 0.35);
  if (aA > 0) alpha(aA, () => {
    ruler(t, 900, eio((t - T0(20) + 0.1) / 0.6), [{ t: T0(20) + 0.1, p: 0.06, txt: 'CAPITALISMO', col: 'rgba(212,175,55,0.5)', size: 28 }, { t: T0(20) + 0.1, p: 0.95, txt: 'COMUNISMO', col: 'rgba(255,138,122,0.5)', size: 28 }]);
    const k = eio((t - wordT(20, 'entre')) / 0.8); const x = lerp(120, 840 * 0.6 + 120 * 0.4 + 70, k);
    alpha(pop(t, T0(20), 0.3), () => { ctx.fillStyle = ORG; ctx.beginPath(); ctx.arc(x, 900, 24, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke(); label(x, 755, 'SOCIALISMO', { size: 44, color: ORG }); });
    label(540, 1110, 'ENTRE MEDIAS', { size: 70, color: '#fff', a: pop(t, wordT(20, 'entre'), 0.3) });
  });
  // B/C: big things become common
  const aB = win(t, tF - 0.25, 999, 0.35);
  if (aB > 0) alpha(aB, () => {
    const merge = eio((t - tTo + 0.2) / 0.8), shr = eio((t - T0(22) + 0.1) / 0.7);
    const boxY = lerp(lerp(700, 640, merge), 590, shr), boxH = lerp(380, 250, shr);
    if (merge > 0) alpha(merge, () => { ctx.fillStyle = 'rgba(232,134,46,0.1)'; rr(130, boxY, 820, boxH, 26); ctx.fill(); ctx.strokeStyle = ORG; ctx.lineWidth = 4; ctx.setLineDash([16, 10]); ctx.lineDashOffset = -t * 30; ctx.stroke(); ctx.setLineDash([]);
      label(540, boxY + boxH - 34, 'DE TODOS', { size: 46, color: ORG, ls: 6 }); });
    const icons = [[tF, factoryIcon, 'FÁBRICAS'], [tB, bankIcon, 'BANCOS'], [tEn, powerIcon, 'ENERGÍA']];
    icons.forEach(([ts, ic, name], i) => { const k = pop(t, ts - 0.1, 0.4); if (k <= 0) return; const x = lerp(230 + i * 310, 330 + i * 210, merge), y = lerp(lerp(860, 800, merge), boxY + boxH * 0.42, shr); const s = lerp(170, 130, merge) * lerp(1, 0.8, shr) * back(k);
      ic(x, y, s, merge > 0.5 ? ORG : GOLD); if (merge < 0.6) label(x, y + 130, name, { size: 38, color: '#fff', a: k * (1 - merge) }); });
    if (t > tSt - 0.1 && shr < 1) { const k = pop(t, tSt - 0.1, 0.3) * (1 - shr); alpha(k, () => { ctx.fillStyle = ORG; rr(200, 1140, 300, 70, 35); ctx.fill(); }); label(350, 1176, 'EL ESTADO', { size: 40, color: '#0A0A0A', a: k }); }
    if (t > tTr - 0.1 && shr < 1) { const k = pop(t, tTr - 0.1, 0.3) * (1 - shr); alpha(k, () => { ctx.fillStyle = 'rgba(10,10,10,0.9)'; rr(560, 1140, 340, 70, 35); ctx.fill(); ctx.strokeStyle = ORG; ctx.lineWidth = 3; ctx.stroke(); }); label(730, 1176, 'O LOS TRABAJADORES', { size: 34, color: ORG, a: k }); }
    // C: small bakery + redistribute
    if (shr > 0) {
      const kb = pop(t, tPq - 0.1, 0.45);
      if (kb > 0) { ctx.save(); ctx.translate(830, 1110); ctx.scale(back(kb), back(kb)); bakery(0, 0, 240, { steam: t, breads: 2 }); ctx.restore(); check(950, 880, 22, GOLD, 8); label(830, 1150, 'PEQUEÑO NEGOCIO', { size: 30, color: GOLD, a: kb }); }
      const kr = pop(t, tRp - 0.1, 0.4);
      for (let i = 0; i < 5; i++) { const x = 140 + i * 110; alpha(kr, () => person(x, 1300, 80, 'rgba(255,255,255,0.85)'));
        const u = clamp((t - tRp - i * 0.15) / 0.7); if (u > 0 && u < 1) coin(lerp(540, x, u), lerp(boxY + boxH, 1180, u) - Math.sin(u * Math.PI) * 80, 16);
        if (u >= 1) coin(x, 1185, 16); }
      if (t > tBa - 0.3) label(330, 1360, 'NADIE SIN LO BÁSICO', { size: 40, color: ORG, a: pop(t, tBa - 0.3, 0.3) });
    }
  });
};

// ============ SOCIAL DEMOCRACY ============
S.sdem = (t, lt) => {
  bgBase(t, '#070a0e');
  const tTu = wordT(24, 'tuya'), tIm = wordT(24, 'impuestos'), tSa = wordT(25, 'sanidad'), tEd = wordT(25, 'educación'), tPe = wordT(25, 'pensiones'), tSu = wordT(26, 'suecia'), tDk = wordT(26, 'dinamarca');
  const pD = T0(26) - 0.2;
  const aD = win(t, pD, 999, 0.4);
  if (aD > 0) alpha(aD, () => {
    const p = worldMap(t, { c: [14, 60.5], s: 1500 * (1 + 0.03 * (t - pD)), y: 960 }, a3 => {
      if (a3 === 'SWE' && t > tSu) return { fill: 'rgba(111,183,255,0.75)', glow: BLUE, stroke: '#dff0ff', lw: 2 };
      if (a3 === 'DNK' && t > tDk) return { fill: 'rgba(111,183,255,0.75)', glow: BLUE, stroke: '#dff0ff', lw: 2 };
    });
    vignette(); const se = p([16, 62]), dk = p([9.5, 56]);
    flag('se', se[0] + 40, se[1] - 150, 120, pop(t, tSu, 0.35)); label(se[0] + 100, se[1] - 175, 'SUECIA', { size: 36, color: '#fff', a: pop(t, tSu, 0.35) });
    flag('dk', dk[0] - 200, dk[1] - 20, 120, pop(t, tDk, 0.35)); label(dk[0] - 140, dk[1] + 100, 'DINAMARCA', { size: 36, color: '#fff', a: pop(t, tDk, 0.35) });
  });
  cards(t, 1, { t: tTu, txt: 'TUYA', col: BLUE }, { t: tIm, txt: 'MERCADO + IMPUESTOS', col: BLUE, size: 46 });
  title(t, 'SOCIALDEMOCRACIA', BLUE, T0(23) - 0.1);
  // A: ≠ socialismo
  const aA = win(t, T0(23) - 0.2, T0(24) - 0.15, 0.35);
  if (aA > 0) alpha(aA, () => {
    const k = pop(t, wordT(23, 'otra'), 0.4);
    label(540, 700, 'EN EUROPA SE HABLA DE', { size: 46, color: 'rgba(255,255,255,0.8)', ls: 3, a: pop(t, T0(23), 0.35) });
    label(540, 820, 'SOCIALDEMOCRACIA', { size: 90, color: BLUE, a: pop(t, wordT(23, 'socialdemocracia') - 0.3, 0.35) });
    label(540, 960, '≠', { size: 130, color: '#fff', a: k });
    label(540, 1100, 'SOCIALISMO', { size: 90, color: ORG, a: k });
    label(540, 1230, 'NO ES LO MISMO', { size: 46, color: 'rgba(255,255,255,0.8)', a: k, ls: 4 });
  });
  // B/C: bakery → taxes → public services
  const aB = win(t, T0(24) - 0.15, pD, 0.35);
  if (aB > 0) alpha(aB, () => {
    const bx = 290, by = 960, hx = 790, hy = 820;
    bakery(bx, by, 330, { steam: t, sign: 'TU PANADERÍA' }); person(bx - 205, by, 120, GOLD, { chef: true });
    label(bx, by + 50, 'COMPITES LIBREMENTE', { size: 32, color: GOLD, a: pop(t, wordT(24, 'compites'), 0.3) });
    const ki = pop(t, tIm - 0.2, 0.4);
    if (ki > 0) {
      piggy(hx, hy, 190 * back(ki), BLUE); label(hx, hy + 135, 'IMPUESTOS', { size: 42, color: BLUE, a: ki, ls: 3 });
      for (let i = 0; i < 4; i++) { const u = ((t - tIm) * 0.8 + i / 4) % 1; if (t < tIm) continue; coin(lerp(bx + 120, hx - 20, u), lerp(by - 250, hy - 90, u) - Math.sin(u * Math.PI) * 120, 16, Math.sin(u * Math.PI)); }
    }
    const svc = [[tSa, hospitalIcon, 'SANIDAD', 230], [tEd, schoolIcon, 'EDUCACIÓN', 540], [tPe, null, 'PENSIONES', 850]];
    svc.forEach(([ts, ic, name, x]) => { const k = pop(t, ts - 0.1, 0.4); if (k <= 0) return; const y = 1230;
      for (let j = 0; j < 2; j++) { const u = ((t - ts) * 0.9 + j / 2) % 1; coin(lerp(hx, x, u), lerp(hy + 60, y - 80, u), 13, Math.sin(u * Math.PI) * 0.9); }
      alpha(k, () => { ctx.fillStyle = 'rgba(111,183,255,0.08)'; rr(x - 140, y - 90, 280, 210, 20); ctx.fill(); ctx.strokeStyle = 'rgba(111,183,255,0.6)'; ctx.lineWidth = 2; ctx.stroke(); });
      if (ic) ic(x, y, 100 * back(k), BLUE); else person(x, y + 45, 110 * back(k), BLUE, { cane: true });
      label(x, y + 92, name, { size: 34, color: '#fff', a: k }); });
  });
};

// ============ MIXED ============
S.mix = (t, lt) => {
  bgBase(t);
  const tPu = wordT(27, 'puro'), tEs = wordT(28, 'españa'), t45 = wordT(28, '45'), tFr = wordT(29, 'francia'), t57 = wordT(29, '57'), tCh = wordT(30, 'china'), tCp = wordT(30, 'comunista'), tPr = wordT(30, 'privadas');
  label(540, 300, 'Y AQUÍ VIENE LO CURIOSO', { size: 42, color: 'rgba(255,255,255,0.75)', ls: 4, a: pop(t, T0(27), 0.3) });
  label(540, 390, 'CASI NINGÚN PAÍS ES PURO', { size: 76, color: GOLD, a: pop(t, tPu - 0.3, 0.35) });
  // A: ruler with flags in the middle
  const aA = win(t, T0(27) - 0.2, T0(28) - 0.1, 0.35);
  if (aA > 0) alpha(aA, () => {
    ruler(t, 900, eio((t - T0(27)) / 0.7), []);
    const k = pop(t, tPu - 0.2, 0.5); ['us', 'dk', 'se', 'es', 'fr', 'cn'].forEach((c, i) => { const ki = clamp((t - tPu + 0.2 - i * 0.1) / 0.5); const x = 230 + i * 110, y = lerp(560, 960, back(ki)); if (ki > 0) flag(c, x - 40, y, 80, ki); });
    [[120, 'PURO'], [960, 'PURO']].forEach(([x, w]) => { alpha(k, () => { cross(x, 1120, 30, REDT, 8, k); label(x, 1180, w, { size: 30, color: REDT }); }); });
    label(540, 1210, 'ECONOMÍAS MIXTAS', { size: 60, color: '#fff', a: pop(t, tPu + 0.3, 0.3) });
  });
  // B: coin grids
  const aB = win(t, T0(28) - 0.1, T0(30) - 0.15, 0.35);
  if (aB > 0) alpha(aB, () => {
    label(540, 520, 'GASTO DEL ESTADO POR CADA 100 € QUE PRODUCE EL PAÍS', { size: 30, color: 'rgba(255,255,255,0.75)', a: pop(t, T0(28), 0.3) });
    const grid = (cx, ts, tn, n, code, name) => { const k = pop(t, ts - 0.1, 0.4); if (k <= 0) return; const cs = 38, gx = cx - cs * 5, gy = 640;
      const fill = Math.round(n * eio((t - tn + 0.1) / 1.1));
      for (let i = 0; i < 100; i++) { const r = 9 - Math.floor(i / 10), c = i % 10; const x = gx + c * cs + cs / 2, y = gy + 70 + r * cs + cs / 2;
        alpha(k, () => { if (i < fill) coin(x, y, cs * 0.42); else { ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.beginPath(); ctx.arc(x, y, cs * 0.42, 0, 7); ctx.fill(); } }); }
      alpha(k, () => { flag(code, cx - 150, gy - 30, 80, k); label(cx - 50, gy + 5, name, { size: 46, color: '#fff', align: 'left' }); });
      if (fill > 0) label(cx, gy + 520, fill + ' €', { size: 96, color: GOLD, a: pop(t, tn - 0.1, 0.3) });
      label(cx, gy + 590, 'DE CADA 100', { size: 32, color: 'rgba(255,255,255,0.7)', a: pop(t, tn, 0.3) }); };
    grid(285, tEs, t45, 45, 'es', 'ESPAÑA'); grid(795, tFr, t57, 57, 'fr', 'FRANCIA');
    src('Gasto público / PIB, 2024. Fuente: Eurostat, Hacienda, Banque de France', 1330);
  });
  // C: China
  const aC = win(t, T0(30) - 0.15, 999, 0.35);
  if (aC > 0) alpha(aC, () => {
    const k = pop(t, tCh - 0.1, 0.45); flag('cn', 390, 560, 300, k); label(540, 860, 'CHINA', { size: 70, color: '#fff', a: k });
    const kc = pop(t, tCp - 0.2, 0.35); alpha(kc, () => { ctx.fillStyle = RED2; rr(120, 920, 840, 90, 45); ctx.fill(); }); label(540, 967, 'PARTIDO COMUNISTA EN EL PODER', { size: 44, color: '#fff', a: kc });
    label(540, 1050, '+', { size: 70, color: '#fff', a: pop(t, tPr - 0.6, 0.3) });
    const kp = pop(t, tPr - 0.5, 0.35); alpha(kp, () => { ctx.fillStyle = GOLD; rr(120, 1090, 840, 90, 45); ctx.fill(); }); label(540, 1137, 'MILLONES DE EMPRESAS PRIVADAS', { size: 44, color: '#0A0A0A', a: kp });
    if (kp > 0) { const R = rng(7); for (let i = 0; i < 16; i++) { const x = 90 + R() * 900, y = 1220 + R() * 130, d = R() * 0.8; const ki = pop(t, tPr - 0.4 + d, 0.3); if (ki > 0 && (x < 400 || x > 680 || y > 1300)) { ctx.save(); ctx.translate(x, y); ctx.scale(back(ki) * 0.24, back(ki) * 0.24); bakery(0, 60, 200, { breads: 1 }); ctx.restore(); } } }
  });
};

// ============ END ============
S.end = (t, lt) => {
  bgBase(t);
  const tM = wordT(31, 'mercado'), tE = wordT(31, 'estado.'), tL = wordT(32, 'línea'), tC = wordT(32, 'te');
  label(540, 330, 'NO ES «CAPITALISMO SÍ O NO»', { size: 54, color: '#fff', a: pop(t, T0(31), 0.35) });
  label(540, 420, 'SINO…', { size: 44, color: 'rgba(255,255,255,0.7)', a: pop(t, wordT(31, 'sino'), 0.3) });
  label(330, 540, '¿CUÁNTO MERCADO?', { size: 56, color: GOLD, a: pop(t, tM - 0.2, 0.3) });
  label(750, 620, '¿CUÁNTO ESTADO?', { size: 56, color: REDT, a: pop(t, tE - 0.3, 0.3) });
  ruler(t, 880, eio((t - T0(31) - 0.3) / 0.8), [], { labSize: 44 });
  const kk = pop(t, tM - 0.2, 0.4);
  if (kk > 0) { const x = 540 + Math.sin((t - tM) * 1.3) * 330; alpha(kk, () => { ctx.save(); ctx.shadowColor = '#fff'; ctx.shadowBlur = 30; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, 880, 34, 0, 7); ctx.fill(); ctx.restore(); ctx.fillStyle = '#fff'; ctx.fillRect(x - 3, 780, 6, 70); label(x, 750, '?', { size: 70, color: '#fff' }); }); }
  label(540, 1060, '¿TÚ DÓNDE PONDRÍAS', { size: 72, color: '#fff', a: pop(t, T0(32), 0.35) });
  label(540, 1150, 'LA LÍNEA?', { size: 110, color: GOLD, a: pop(t, tL - 0.2, 0.35) });
  label(540, 1260, 'TE LEO EN COMENTARIOS 👇', { size: 44, color: 'rgba(255,255,255,0.85)', a: pop(t, tC, 0.3), ls: 3 });
  const lk = eo((t - LOGO) / 0.3);
  if (lk > 0) { ctx.save(); ctx.globalAlpha = lk; ctx.fillStyle = 'rgba(0,0,0,0.85)'; ctx.fillRect(0, 1380, W, 230); ctx.font = '700 150px Osw'; ctx.letterSpacing = '24px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = GOLD; ctx.shadowBlur = 30; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 552, 1495); ctx.restore(); }
};

// scene transition flash
function transition(t) { for (const k of order) { const s = SC[k].start; const d = t - s; if (d > -0.12 && d < 0.18 && s > 0.5) { ctx.fillStyle = `rgba(212,175,55,${0.16 * (1 - Math.abs(d) / 0.18)})`; ctx.fillRect(0, 0, W, H); } } }

window.render = function (t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  let key = order[0]; for (const k of order) if (t >= SC[k].start) key = k;
  const st = SC[key].start, lt = t - st;
  S[key](t, lt);
  transition(t);
  if (t < LOGO) subtitles(t);
  finish(t);
  return key;
};
window.SCENES = SC; window.ORDER = order; window.LOGO_T = LOGO;
