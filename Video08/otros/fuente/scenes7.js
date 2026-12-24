// ---------- Vídeo 07 · ¿Qué pasaría si se acabara el petróleo mañana? ----------
const FL = {};
window.READY = Promise.all(['sa', 'ru', 've', 'es', 'is', 'fr'].map(c => new Promise(r => { const im = new Image(); im.onload = () => { FL[c] = im; r(); }; im.onerror = r; im.src = 'flags/' + c + '.svg'; })));
const RED2 = '#C0392B', REDT = '#ff8a7a', GREY = '#6b6b6b', GREEN = '#5CD18B', GREEN_RGB = '92,209,139', BLUE = '#6FB7FF', OIL = '#0d0b07';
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
function cross(x, y, s, col, lw = 10, k = 1) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); const a = clamp(k * 2), b = clamp(k * 2 - 1); ctx.moveTo(x - s, y - s); ctx.lineTo(x - s + 2 * s * a, y - s + 2 * s * a); if (b > 0) { ctx.moveTo(x + s, y - s); ctx.lineTo(x + s - 2 * s * b, y - s + 2 * s * b); } ctx.stroke(); ctx.restore(); }
function check(x, y, s, col, lw = 8) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - s, y); ctx.lineTo(x - s * 0.3, y + s * 0.7); ctx.lineTo(x + s, y - s * 0.7); ctx.stroke(); ctx.restore(); }
function alpha(a, fn) { if (a <= 0.003) return; ctx.save(); ctx.globalAlpha *= clamp(a); fn(); ctx.restore(); }
function scaled(x, y, s, fn) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fn(); ctx.restore(); }
// label that respects the current group alpha
function L(x, y, txt, o = {}) { const g = ctx.globalAlpha; label(x, y, txt, { ...o, a: (o.a == null ? 1 : o.a) * g }); }
function bgBase(t, tint = '#0A0A0A') { ctx.fillStyle = tint; ctx.fillRect(0, 0, W, H); tacticalGrid(t, 0.035); const g = ctx.createRadialGradient(540, 900, 100, 540, 900, 1000); g.addColorStop(0, 'rgba(212,175,55,0.07)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function src(txt, y) { L(1030, y, txt, { size: 22, font: 'Inter', w: 600, color: 'rgba(255,255,255,0.5)', align: 'right' }); }
function flag(code, x, y, w, k = 1) {
  const im = FL[code]; if (!im || k <= 0) return; const h = w * 0.75;
  ctx.save(); ctx.globalAlpha *= clamp(k * 1.5); const s = lerp(1.35, 1, eo(k));
  ctx.translate(x + w / 2, y + h / 2); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 20; ctx.drawImage(im, -w / 2, -h / 2, w, h); ctx.shadowBlur = 0;
  ctx.strokeStyle = `rgba(${GOLD_RGB},0.9)`; ctx.lineWidth = 3; ctx.strokeRect(-w / 2, -h / 2, w, h); ctx.restore();
}
function stamp(x, y, txt, k, col = RED2, rot = -0.12, size = 54) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const s = lerp(2.2, 1, eo(k)); ctx.scale(s, s); ctx.globalAlpha *= clamp(k * 1.6);
  ctx.font = `700 ${size}px Osw`; ctx.letterSpacing = '4px'; const w = ctx.measureText(txt).width + 50;
  ctx.strokeStyle = col; ctx.lineWidth = 6; rr(-w / 2, -size * 0.75, w, size * 1.5, 10); ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 2, 3); ctx.restore();
}
function title(t, txt, col, at, y = 330, size = 78) { const k = pop(t, at, 0.4); if (k <= 0) return; ctx.save(); ctx.translate(540, y); ctx.scale(lerp(1.3, 1, eo(k)), lerp(1.3, 1, eo(k))); L(0, 0, txt, { size, color: col, a: k, ls: 4 }); ctx.restore(); }

// ---------- icons (drawn around 0,0 at ~100 units) ----------
function barrel(x, y, s, level = 1, t = 0, grey = false) {
  scaled(x, y, s / 100, () => {
    const w = 64, h = 92, gold = grey ? '#555' : GOLD;
    // body clip with oil
    ctx.save(); rr(-w, -h, 2 * w, 2 * h, 18); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.fillRect(-w, -h, 2 * w, 2 * h);
    const top = h - 2 * h * clamp(level);
    if (level > 0.001) {
      const og = ctx.createLinearGradient(0, -h, 0, h); og.addColorStop(0, '#8a6516'); og.addColorStop(1, '#2e2006'); ctx.fillStyle = og; ctx.beginPath(); ctx.moveTo(-w, h);
      for (let i = 0; i <= 20; i++) { const xx = -w + i * w / 10; ctx.lineTo(xx, top + Math.sin(i * 0.9 + t * 4) * 3.5); }
      ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
      const g = ctx.createLinearGradient(0, top - 4, 0, top + 18); g.addColorStop(0, 'rgba(255,225,140,0.9)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(-w, top - 4, 2 * w, 22);
    }
    ctx.restore();
    ctx.strokeStyle = gold; ctx.lineWidth = 7; rr(-w, -h, 2 * w, 2 * h, 18); ctx.stroke();
    ctx.lineWidth = 6; [-h * 0.45, h * 0.45].forEach(yy => { ctx.beginPath(); ctx.moveTo(-w, yy); ctx.lineTo(w, yy); ctx.stroke(); });
    ctx.fillStyle = gold; rr(-w - 6, -h - 10, 2 * w + 12, 14, 6); ctx.fill(); rr(-w - 6, h - 4, 2 * w + 12, 14, 6); ctx.fill();
  });
}
function drop(x, y, r, col = GOLD) { ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y - r * 1.6); ctx.bezierCurveTo(x + r * 0.2, y - r, x + r, y - r * 0.2, x + r, y + r * 0.25); ctx.arc(x, y + r * 0.25, r, 0, Math.PI); ctx.bezierCurveTo(x - r, y - r * 0.2, x - r * 0.2, y - r, x, y - r * 1.6); ctx.fill(); ctx.restore(); }
function carIcon(x, y, s, col) { scaled(x, y, s / 100, () => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-58, 18); ctx.lineTo(-58, -2); ctx.lineTo(-38, -8); ctx.lineTo(-20, -30); ctx.lineTo(22, -30); ctx.lineTo(40, -8); ctx.lineTo(58, -2); ctx.lineTo(58, 18); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#0A0A0A'; ctx.beginPath(); ctx.moveTo(-14, -24); ctx.lineTo(-28, -8); ctx.lineTo(-2, -8); ctx.lineTo(-2, -24); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(4, -24); ctx.lineTo(4, -8); ctx.lineTo(30, -8); ctx.lineTo(18, -24); ctx.closePath(); ctx.fill(); [-32, 32].forEach(wx => { ctx.fillStyle = '#0A0A0A'; ctx.beginPath(); ctx.arc(wx, 20, 15, 0, 7); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(wx, 20, 9, 0, 7); ctx.fill(); }); }); }
function truckIcon(x, y, s, col) { scaled(x, y, s / 100, () => { ctx.fillStyle = col; ctx.fillRect(-62, -36, 76, 50); ctx.beginPath(); ctx.moveTo(18, -22); ctx.lineTo(42, -22); ctx.lineTo(60, 0); ctx.lineTo(60, 14); ctx.lineTo(18, 14); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#0A0A0A'; ctx.fillRect(26, -16, 14, 12); [-44, -18, 42].forEach(wx => { ctx.fillStyle = '#0A0A0A'; ctx.beginPath(); ctx.arc(wx, 18, 13, 0, 7); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(wx, 18, 7, 0, 7); ctx.fill(); }); }); }
function shipIcon(x, y, s, col) { scaled(x, y, s / 100, () => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-64, 2); ctx.lineTo(64, 2); ctx.lineTo(48, 30); ctx.lineTo(-50, 30); ctx.closePath(); ctx.fill(); ctx.fillRect(-46, -16, 26, 16); ctx.fillRect(-16, -16, 26, 16); ctx.fillRect(14, -16, 26, 16); ctx.fillRect(-42, -34, 20, 16); ctx.fillRect(-12, -34, 20, 16); ctx.fillRect(42, -40, 16, 40); ctx.fillStyle = '#0A0A0A'; ctx.fillRect(46, -32, 8, 6); }); }
function planeIcon(x, y, s, col) { scaled(x, y, s / 100, () => { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 62, 10, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-6, -4); ctx.lineTo(18, -4); ctx.lineTo(-10, -46); ctx.lineTo(-22, -46); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(-6, 4); ctx.lineTo(18, 4); ctx.lineTo(-10, 46); ctx.lineTo(-22, 46); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(-48, -4); ctx.lineTo(-38, -4); ctx.lineTo(-52, -24); ctx.lineTo(-60, -24); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(-48, 4); ctx.lineTo(-38, 4); ctx.lineTo(-52, 24); ctx.lineTo(-60, 24); ctx.closePath(); ctx.fill(); }); }
function pumpIcon(x, y, s, col) { scaled(x, y, s / 100, () => { ctx.fillStyle = col; rr(-36, -52, 52, 104, 8); ctx.fill(); ctx.fillStyle = '#0A0A0A'; rr(-26, -42, 32, 26, 4); ctx.fill(); ctx.fillStyle = col; ctx.fillRect(-44, 48, 68, 8); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(16, -24); ctx.lineTo(34, -24); ctx.lineTo(40, -10); ctx.lineTo(40, 26); ctx.quadraticCurveTo(40, 36, 32, 36); ctx.stroke(); }); }
function tractorIcon(x, y, s, col) { scaled(x, y, s / 100, () => { ctx.fillStyle = col; ctx.fillRect(-30, -10, 74, 26); ctx.fillRect(-26, -46, 36, 38); ctx.fillStyle = '#0A0A0A'; ctx.fillRect(-20, -40, 24, 20); ctx.fillStyle = col; ctx.fillRect(30, -34, 7, 26); ctx.fillStyle = '#0A0A0A'; ctx.beginPath(); ctx.arc(-22, 22, 28, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(38, 30, 18, 0, 7); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(-22, 22, 22, 0, 7); ctx.stroke(); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(38, 30, 13, 0, 7); ctx.stroke(); }); }
function bottleIcon(x, y, s, col) { scaled(x, y, s / 100, () => { ctx.fillStyle = col; ctx.fillRect(-9, -56, 18, 10); ctx.beginPath(); ctx.moveTo(-9, -46); ctx.lineTo(9, -46); ctx.quadraticCurveTo(24, -30, 24, -10); ctx.lineTo(24, 46); ctx.quadraticCurveTo(24, 54, 16, 54); ctx.lineTo(-16, 54); ctx.quadraticCurveTo(-24, 54, -24, 46); ctx.lineTo(-24, -10); ctx.quadraticCurveTo(-24, -30, -9, -46); ctx.fill(); ctx.fillStyle = '#0A0A0A'; ctx.fillRect(-24, 2, 48, 18); }); }
function shirtIcon(x, y, s, col) { scaled(x, y, s / 100, () => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-16, -44); ctx.quadraticCurveTo(0, -30, 16, -44); ctx.lineTo(52, -26); ctx.lineTo(40, 0); ctx.lineTo(28, -6); ctx.lineTo(28, 48); ctx.lineTo(-28, 48); ctx.lineTo(-28, -6); ctx.lineTo(-40, 0); ctx.lineTo(-52, -26); ctx.closePath(); ctx.fill(); }); }
function roadIcon(x, y, s, col) { scaled(x, y, s / 100, () => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-16, -50); ctx.lineTo(16, -50); ctx.lineTo(54, 50); ctx.lineTo(-54, 50); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#0A0A0A'; for (let i = 0; i < 4; i++) { const yy = -42 + i * 26, w = 3 + i * 1.6; ctx.fillRect(-w, yy, 2 * w, 14); } }); }
function tireIcon(x, y, s, col) { scaled(x, y, s / 100, () => { ctx.strokeStyle = col; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(0, 0, 38, 0, 7); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, 12, 0, 7); ctx.fill(); ctx.strokeStyle = '#0A0A0A'; ctx.lineWidth = 4; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 30, Math.sin(a) * 30); ctx.lineTo(Math.cos(a) * 48, Math.sin(a) * 48); ctx.stroke(); } }); }
function pillIcon(x, y, s, col) { scaled(x, y, s / 100, () => { ctx.save(); ctx.rotate(-0.6); ctx.fillStyle = col; rr(-50, -20, 100, 40, 20); ctx.fill(); ctx.fillStyle = '#0A0A0A'; ctx.fillRect(-2, -20, 4, 40); ctx.fillStyle = 'rgba(0,0,0,0.25)'; rr(2, -20, 48, 40, 20); ctx.fill(); ctx.restore(); }); }
function atomIcon(x, y, s, col, t = 0) { scaled(x, y, s / 100, () => { ctx.strokeStyle = col; ctx.lineWidth = 5; for (let i = 0; i < 3; i++) { ctx.save(); ctx.rotate(i * Math.PI / 3 + t * 0.4); ctx.beginPath(); ctx.ellipse(0, 0, 50, 18, 0, 0, 7); ctx.stroke(); ctx.restore(); } ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, 10, 0, 7); ctx.fill(); }); }
function volcanoIcon(x, y, s, col, t = 0) { scaled(x, y, s / 100, () => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-56, 44); ctx.lineTo(-16, -16); ctx.lineTo(16, -16); ctx.lineTo(56, 44); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.75)'; for (let i = 0; i < 3; i++) { const u = (t * 0.6 + i / 3) % 1; ctx.globalAlpha = Math.sin(u * Math.PI) * 0.8; ctx.beginPath(); ctx.arc(Math.sin(u * 6 + i) * 8, -24 - u * 40, 7 + u * 10, 0, 7); ctx.fill(); } }); }
function sunWindIcon(x, y, s, col, t = 0) { scaled(x, y, s / 100, () => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(-26, -20, 16, 0, 7); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(-26 + Math.cos(a) * 22, -20 + Math.sin(a) * 22); ctx.lineTo(-26 + Math.cos(a) * 30, -20 + Math.sin(a) * 30); ctx.stroke(); } ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(26, -14); ctx.lineTo(26, 50); ctx.stroke(); ctx.save(); ctx.translate(26, -14); ctx.rotate(t * 2.5); for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI * 2 / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -40); ctx.stroke(); } ctx.restore(); ctx.beginPath(); ctx.arc(26, -14, 5, 0, 7); ctx.fill(); }); }
function shelf(x, y, w, h, fill, t) { // supermarket shelf, fill 0..1
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 5; ctx.strokeRect(x, y, w, h);
  const rows = 3, cols = 8, R = rng(11); for (let r = 0; r < rows; r++) { const yy = y + (r + 1) * h / rows; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke();
    for (let c = 0; c < cols; c++) { const id = r * cols + c, thr = R(); if (thr > fill) continue; const bw = w / cols * 0.7, bx = x + c * w / cols + w / cols * 0.15, bh = h / rows * (0.5 + R() * 0.3);
      ctx.fillStyle = [GOLD, '#e0e0e0', ORG2, '#c9a227'][id % 4]; rr(bx, yy - bh - 3, bw, bh, 5); ctx.fill(); } }
  ctx.restore();
}
const ORG2 = '#E8862E';

// ---------- map ----------
function worldMap(cam, style) {
  const p = d3.geoMercator().scale(cam.s).translate([540, cam.y || 900]).center(cam.c);
  const path = d3.geoPath(p, ctx); ctx.save(); ctx.lineJoin = 'round';
  ctx.beginPath(); path(GRAT15); ctx.strokeStyle = `rgba(${GOLD_RGB},0.06)`; ctx.lineWidth = 1; ctx.stroke();
  for (const f of FEATS) { const st = style(f.properties.a3) || {}; ctx.beginPath(); path(f); ctx.fillStyle = '#181818'; ctx.fill();
    if (st.fill) { ctx.save(); ctx.fillStyle = st.fill; if (st.glow) { ctx.shadowColor = st.glow; ctx.shadowBlur = 35; } ctx.fill(); ctx.restore(); }
    ctx.strokeStyle = st.stroke || 'rgba(255,255,255,0.22)'; ctx.lineWidth = st.lw || 0.9; ctx.stroke(); }
  ctx.restore(); return p;
}
function vignette() { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(0,0,0,0.85)'); g.addColorStop(0.25, 'rgba(0,0,0,0.0)'); g.addColorStop(0.7, 'rgba(0,0,0,0)'); g.addColorStop(0.8, 'rgba(0,0,0,0.85)'); g.addColorStop(1, 'rgba(0,0,0,0.95)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
const mix = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const rgbMix = (c1, c2, k) => `rgb(${c1.map((v, i) => Math.round(lerp(v, c2[i], k))).join(',')})`;

const S = {};

// ============ HOOK ============
S.hook = (t, lt) => {
  bgBase(t);
  const tMa = wordT(0, 'mañana,'), tAc = wordT(0, 'acabara'), tPe = wordT(0, 'petróleo'), t50 = wordT(1, 'cincuenta'), tM2 = T0(2);
  L(540, 330, '¿Y SI MAÑANA', { size: 70, color: '#fff', a: pop(t, tMa - 0.25, 0.35), ls: 3 });
  L(540, 430, 'SE ACABARA EL PETRÓLEO?', { size: 76, color: GOLD, a: pop(t, tAc - 0.1, 0.35), ls: 2 });
  // barrel draining
  const kb = pop(t, 0.1, 0.5); const drain = eio((t - tPe) / 1.4); const lvl = 0.92 * (1 - drain);
  if (kb > 0) {
    const yb = 850 + (1 - back(kb)) * 80;
    const g = ctx.createRadialGradient(540, yb, 40, 540, yb, 420); g.addColorStop(0, `rgba(${GOLD_RGB},${0.16 * kb})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 400, W, 900);
    alpha(kb, () => barrel(540, yb, 300, lvl, t));
    // drips falling out when empty
    if (t > tPe + 1.2) { const u = ((t - tPe - 1.2) * 0.9) % 1; alpha(Math.sin(u * Math.PI), () => drop(540, yb + 300 + u * 160, 18)); }
    // gauge
    const pct = Math.round(lvl / 0.92 * 100);
    alpha(kb, () => { L(860, yb - 150, pct + '%', { size: 64, color: pct < 15 ? REDT : GOLD }); L(860, yb - 95, 'QUEDA', { size: 28, color: 'rgba(255,255,255,0.6)', ls: 3 }); });
  }
  // "en 50 años" crossed  /  MAÑANA slam
  const k50 = win(t, t50 - 0.1, tM2 + 0.1, 0.25);
  if (k50 > 0) alpha(k50, () => { L(540, 1280, 'EN 50 AÑOS', { size: 64, color: 'rgba(255,255,255,0.8)' }); cross(540, 1280, 50, REDT, 9, eio((t - t50 - 0.35) / 0.35)); ctx.fillStyle = REDT; ctx.fillRect(360, 1278, 360 * eio((t - t50 - 0.3) / 0.3), 6); });
  stamp(540, 1290, 'MAÑANA', pop(t, tM2 - 0.05, 0.3), RED2, -0.08, 92);
};

// ============ USO: 104 millones / piscinas ============
S.uso = (t, lt) => {
  bgBase(t);
  const tN = wordT(3, '104'), tB = wordT(3, 'barriles'), tP = wordT(4, 'seis'), tPi = wordT(4, 'piscinas'), tCd = T0(5);
  L(540, 300, 'CADA DÍA EL MUNDO CONSUME', { size: 46, color: 'rgba(255,255,255,0.8)', a: pop(t, T0(3), 0.3), ls: 3 });
  // counter
  const kc = pop(t, tN - 0.2, 0.3); const n = Math.round(104 * eio((t - tN + 0.2) / 1.2));
  const aTop = 1 - 0.0 * clamp((t - tP) / 0.4);
  if (kc > 0) alpha(kc * aTop, () => {
    ctx.save(); ctx.translate(540, 430); L(0, 0, n + ' MILLONES', { size: 112, color: GOLD, ls: 2 }); ctx.restore();
    L(540, 530, 'DE BARRILES', { size: 52, color: '#fff', a: pop(t, tB - 0.2, 0.3), ls: 4 });
  });
  // barrels row (before pools)
  const aBar = win(t, tN - 0.1, tP - 0.1, 0.3);
  if (aBar > 0) alpha(aBar, () => { for (let i = 0; i < 10; i++) { const k = pop(t, tN + i * 0.1, 0.3); if (k > 0) alpha(k, () => barrel(150 + (i % 5) * 195, 740 + Math.floor(i / 5) * 280 + (1 - back(k)) * 40, 105, 0.85, t + i)); } L(540, 1290, '1 BARRIL = 159 LITROS', { size: 40, color: 'rgba(255,255,255,0.7)', a: pop(t, tB, 0.3), ls: 2 }); });
  // pools grid
  const kp = pop(t, tP - 0.1, 0.35);
  if (kp > 0) alpha(kp, () => {
    const cols = 10, rows = 8, pw = 84, ph = 52, gx = 540 - cols * (pw + 10) / 2 + 5, gy = 640;
    const fill = clamp((t - tPi + 0.3) / 2.6);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const i = r * cols + c, x = gx + c * (pw + 10), y = gy + r * (ph + 12);
      const ki = clamp(fill * rows * cols - i);
      ctx.strokeStyle = 'rgba(111,183,255,0.55)'; ctx.lineWidth = 2; rr(x, y, pw, ph, 6); ctx.stroke();
      ctx.fillStyle = 'rgba(111,183,255,0.12)'; rr(x, y, pw, ph, 6); ctx.fill();
      if (ki > 0) { ctx.fillStyle = '#6b4e12'; rr(x + 2, y + ph * (1 - ki) + 2, pw - 4, ph * ki - 4 < 0 ? 0 : ph * ki - 4, 4); ctx.fill(); ctx.fillStyle = 'rgba(255,225,140,0.9)'; ctx.fillRect(x + 4, y + ph * (1 - ki) + 2, pw - 8, 3); }
      ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1; for (let l = 1; l < 4; l++) { ctx.beginPath(); ctx.moveTo(x + 4, y + l * ph / 4); ctx.lineTo(x + pw - 4, y + l * ph / 4); ctx.stroke(); } }
    L(540, 1210, '+ DE 6.000 PISCINAS OLÍMPICAS', { size: 62, color: '#fff', a: pop(t, tPi - 0.1, 0.35) });
  });
  stamp(540, 1330, 'CADA DÍA', pop(t, tCd - 0.05, 0.3), GOLD, -0.06, 70);
};

// ============ TRANSPORTE ============
S.trans = (t, lt) => {
  bgBase(t);
  const tTr = wordT(6, 'transporte'), tCo = wordT(7, 'coches'), tCa = wordT(7, 'camiones'), tBa = wordT(7, 'barcos'), tAv = wordT(7, 'aviones'), tDe = wordT(7, 'derivados');
  const tGa = wordT(8, 'gasolineras'), tAe = wordT(8, 'aeropuertos'), tPu = wordT(8, 'puertos');
  L(540, 260, 'HORA 1', { size: 40, color: REDT, a: pop(t, T0(6), 0.3), ls: 6 });
  title(t, 'SE PARA EL TRANSPORTE', '#fff', tTr - 0.3, 340, 70);
  // A: four vehicles
  const aA = win(t, T0(6) + 0.2, tGa - 0.15, 0.35);
  if (aA > 0) alpha(aA, () => {
    const items = [[tCo, carIcon, 'COCHES', 300, 640], [tCa, truckIcon, 'CAMIONES', 780, 640], [tBa, shipIcon, 'BARCOS', 300, 980], [tAv, planeIcon, 'AVIONES', 780, 980]];
    items.forEach(([ts, ic, nm, x, y], i) => { const k = pop(t, ts - 0.15, 0.4); if (k <= 0) return;
      alpha(k, () => { ctx.fillStyle = 'rgba(212,175,55,0.07)'; rr(x - 200, y - 140, 400, 280, 24); ctx.fill(); ctx.strokeStyle = 'rgba(212,175,55,0.5)'; ctx.lineWidth = 2; ctx.stroke(); });
      const bob = Math.sin(t * 3 + i) * 4; ic(x + (i === 3 ? Math.sin(t * 1.5) * 10 : 0), y - 20 + bob, 210 * back(k), GOLD);
      L(x, y + 100, nm, { size: 40, color: '#fff', a: k, ls: 2 }); });
    const kd = pop(t, tDe - 0.2, 0.35);
    alpha(kd, () => { ctx.fillStyle = 'rgba(0,0,0,0.75)'; rr(90, 1180, 900, 130, 24); ctx.fill(); ctx.strokeStyle = GOLD; ctx.lineWidth = 3; ctx.stroke(); drop(170, 1250, 22); L(570, 1215, 'LA MAYORÍA FUNCIONA CON', { size: 38, color: '#fff' }); L(570, 1272, 'DERIVADOS DEL PETRÓLEO', { size: 46, color: GOLD }); });
  });
  // B: shut-down tiles
  const aB = win(t, tGa - 0.25, 999, 0.35);
  if (aB > 0) alpha(aB, () => {
    const tiles = [[tGa, pumpIcon, 'GASOLINERAS', 'CERRADO', 560], [tAe, planeIcon, 'AEROPUERTOS', 'CANCELADO', 830], [tPu, shipIcon, 'PUERTOS', 'PARADO', 1100]];
    tiles.forEach(([ts, ic, nm, st, y]) => { const k = pop(t, ts - 0.2, 0.4); if (k <= 0) return; const ks = pop(t, ts + 0.35, 0.3);
      alpha(k, () => { ctx.fillStyle = 'rgba(255,255,255,0.04)'; rr(100, y - 115, 880, 230, 24); ctx.fill(); ctx.strokeStyle = rgbMix([212, 175, 55], [192, 57, 43], ks); ctx.lineWidth = 3; ctx.stroke(); });
      ic(250, y, 170 * back(k), rgbMix([212, 175, 55], [107, 107, 107], ks));
      L(380, y - 40, nm, { size: 50, color: '#fff', align: 'left', a: k, ls: 2 });
      stamp(560, y + 40, st, ks, RED2, -0.05, 40); });
  });
};

// ============ COMIDA ============
S.comida = (t, lt) => {
  bgBase(t);
  const tSu = wordT(9, 'supermercados'), tVa = wordT(9, 'vaciarse'), tTr = wordT(10, 'tractores'), tCi = wordT(10, 'ciudades'), tEn = wordT(10, 'encarece');
  L(540, 260, 'DÍA 3', { size: 40, color: REDT, a: pop(t, T0(9), 0.3), ls: 6 });
  title(t, 'LA COMIDA NO LLEGA', '#fff', T0(9) + 0.1, 340, 70);
  // A: truck stopped + shelf emptying
  const aA = win(t, T0(9) - 0.1, tTr - 0.3, 0.3);
  if (aA > 0) alpha(aA, () => {
    const kt = pop(t, T0(9), 0.4); truckIcon(540, 560, 240 * back(kt), rgbMix([212, 175, 55], [107, 107, 107], clamp((t - T0(9) - 0.5) / 0.5)));
    cross(540, 560, 70, REDT, 12, eio((t - T0(9) - 0.6) / 0.4));
    const ks = pop(t, tSu - 0.2, 0.4); const fill = 1 - eio((t - tVa + 0.8) / 1.4) * 0.92;
    alpha(ks, () => { shelf(160, 760, 760, 430, fill, t); L(540, 720, 'SUPERMERCADO', { size: 40, color: 'rgba(255,255,255,0.75)', ls: 4 }); });
  });
  // B: tractor / city / prices
  const aB = win(t, tTr - 0.3, 999, 0.3);
  if (aB > 0) alpha(aB, () => {
    const kt = pop(t, tTr - 0.25, 0.4); alpha(kt, () => { ctx.fillStyle = 'rgba(255,255,255,0.04)'; rr(100, 480, 400, 300, 24); ctx.fill(); });
    tractorIcon(300, 620, 200 * back(kt), rgbMix([212, 175, 55], [107, 107, 107], clamp((t - tTr - 0.3) / 0.4))); cross(300, 620, 60, REDT, 10, eio((t - tTr - 0.4) / 0.35)); L(300, 740, 'NO ARRANCAN', { size: 34, color: REDT, a: kt });
    // city skyline with broken route
    const kc = pop(t, tCi - 0.3, 0.4);
    alpha(kc, () => { ctx.fillStyle = 'rgba(255,255,255,0.04)'; rr(580, 480, 400, 300, 24); ctx.fill(); ctx.fillStyle = GOLD; [[620, 70], [670, 120], [720, 90], [770, 150], [830, 100], [880, 130], [925, 80]].forEach(([x, h]) => ctx.fillRect(x, 700 - h, 40, h)); ctx.fillStyle = '#0A0A0A'; for (let i = 0; i < 18; i++) ctx.fillRect(628 + (i % 7) * 50, 660 - Math.floor(i / 7) * 30, 10, 12); L(780, 740, 'CIUDADES', { size: 34, color: '#fff' }); });
    if (kc > 0) { ctx.save(); ctx.setLineDash([18, 14]); ctx.strokeStyle = `rgba(${GOLD_RGB},${kc})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(420, 860); ctx.quadraticCurveTo(540, 930, 660, 860); ctx.stroke(); ctx.restore(); cross(540, 905, 28, REDT, 8, eio((t - tCi) / 0.3)); }
    // price arrow
    const kp = pop(t, tEn - 0.3, 0.4);
    if (kp > 0) alpha(kp, () => { const u = eio((t - tEn + 0.2) / 1.2); ctx.strokeStyle = REDT; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); const pts = [[170, 1300], [330, 1240], [470, 1260], [640, 1130], [860, 1010]]; ctx.moveTo(...pts[0]); const N = Math.max(1, u * (pts.length - 1)); for (let i = 1; i <= Math.floor(N); i++) ctx.lineTo(...pts[i]); const fi = Math.floor(N); if (fi < pts.length - 1) { const f = N - fi; ctx.lineTo(...mix(pts[fi], pts[fi + 1], f)); } ctx.stroke();
      if (u > 0.95) { ctx.fillStyle = REDT; ctx.beginPath(); ctx.moveTo(900, 985); ctx.lineTo(830, 990); ctx.lineTo(875, 1045); ctx.closePath(); ctx.fill(); }
      L(330, 1100, 'PRECIOS', { size: 70, color: REDT, a: pop(t, tEn - 0.1, 0.3) }); L(330, 1170, 'POR LAS NUBES', { size: 40, color: '#fff', a: pop(t, tEn + 0.1, 0.3) }); });
  });
};

// ============ OCULTO ============
S.oculto = (t, lt) => {
  bgBase(t);
  const tCo = wordT(11, 'combustible'), items = [['plástico', bottleIcon, 'PLÁSTICO'], ['ropa', shirtIcon, 'ROPA'], ['asfalto', roadIcon, 'ASFALTO'], ['neumáticos', tireIcon, 'NEUMÁTICOS'], ['medicamentos', pillIcon, 'MEDICAMENTOS']];
  L(540, 300, 'EL PETRÓLEO NO ES', { size: 52, color: 'rgba(255,255,255,0.85)', a: pop(t, T0(11), 0.3), ls: 3 });
  L(540, 385, 'SOLO COMBUSTIBLE', { size: 82, color: GOLD, a: pop(t, tCo - 0.25, 0.35), ls: 3 });
  const kb = pop(t, T0(11) + 0.2, 0.45), cx = 540, cy = 850;
  alpha(kb, () => { const g = ctx.createRadialGradient(cx, cy, 30, cx, cy, 300); g.addColorStop(0, `rgba(${GOLD_RGB},0.18)`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(200, 500, 680, 700); barrel(cx, cy, 145 * back(kb), 0.8, t); });
  items.forEach(([w, ic, nm], i) => { const ts = wordT(12, w), k = pop(t, ts - 0.15, 0.4); if (k <= 0) return;
    const a = -Math.PI / 2 + (i - 2) * 0.0 + i * (Math.PI * 2 / 5) + Math.PI / 5 * 0, R = 330;
    const x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R * 1.0 + 30;
    ctx.save(); ctx.strokeStyle = `rgba(${GOLD_RGB},${0.45 * k})`; ctx.lineWidth = 3; ctx.setLineDash([10, 10]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * 120, cy + Math.sin(a) * 130); ctx.lineTo(lerp(cx, x, eo(k)), lerp(cy, y, eo(k))); ctx.stroke(); ctx.restore();
    alpha(k, () => { ctx.fillStyle = 'rgba(10,10,10,0.92)'; ctx.beginPath(); ctx.arc(x, y, 95, 0, 7); ctx.fill(); ctx.strokeStyle = GOLD; ctx.lineWidth = 3; ctx.stroke(); });
    ic(x, y - 12, 105 * back(k), GOLD); L(x, y + 125, nm, { size: 34, color: '#fff', a: k, ls: 2 }); });
  const kh = pop(t, wordT(12, 'hospital') - 0.2, 0.35);
  if (kh > 0) alpha(kh, () => { ctx.fillStyle = 'rgba(0,0,0,0.75)'; rr(240, 1300, 600, 80, 40); ctx.fill(); L(540, 1340, '+ MATERIAL DE HOSPITAL', { size: 40, color: GOLD }); });
};

// ============ PIERDE ============
const PRODUCERS = { SAU: [45, 24, 'sa', 'ARABIA SAUDÍ', 'arabia'], RUS: [70, 61, 'ru', 'RUSIA', 'rusia'], VEN: [-66, 7, 've', 'VENEZUELA', 'venezuela'] };
S.pierde = (t, lt) => {
  bgBase(t, '#060606');
  const tHu = wordT(13, 'hundirse'), tVe = wordT(13, 'venderlo'), tCm = wordT(15, 'compran'), tEs = wordT(16, 'españa'), tNo = wordT(16, 'no');
  const zk = eio((t - T0(15) + 0.2) / 1.3);
  const cam = { c: mix([10, 33], [-4, 40], zk), s: lerp(330, 2300, zk * zk), y: 860 };
  const prodK = c => { const p = PRODUCERS[c]; return p ? pop(t, wordT(14, p[4]) - 0.15, 0.4) : 0; };
  const proj = worldMap(cam, a3 => {
    if (PRODUCERS[a3]) { const k = prodK(a3), r = clamp((t - wordT(14, PRODUCERS[a3][4]) - 0.5) / 0.6); if (k > 0) return { fill: r > 0 ? rgbMix([212, 175, 55], [192, 57, 43], r) : `rgba(${GOLD_RGB},${0.85 * k})`, stroke: GOLD, lw: 1.5, glow: r > 0.5 ? 'rgba(192,57,43,0.8)' : `rgba(${GOLD_RGB},0.6)` }; }
    if (a3 === 'ESP') { const k = pop(t, tEs - 0.15, 0.4); if (k > 0) return { fill: rgbMix([212, 175, 55], [192, 57, 43], clamp((t - tNo) / 0.5)), stroke: '#fff', lw: 2, glow: 'rgba(192,57,43,0.7)' }; }
    return null; });
  vignette();
  title(t, 'QUIÉN PIERDE', REDT, tHu - 0.3, 300, 80);
  L(540, 390, 'LOS QUE VIVEN DE VENDERLO', { size: 44, color: '#fff', a: pop(t, tVe - 0.3, 0.3) * (1 - clamp((t - T0(15) + 0.3) / 0.4)), ls: 2 });
  L(540, 380, 'Y LOS QUE LO COMPRAN FUERA', { size: 44, color: '#fff', a: pop(t, tCm - 0.2, 0.3), ls: 2 });
  // producer flags & down arrows
  const fa = 1 - clamp((t - T0(15)) / 0.4);
  if (fa > 0) alpha(fa, () => Object.values(PRODUCERS).forEach(([lon, lat, code, name, w]) => { const k = pop(t, wordT(14, w) - 0.15, 0.4); if (k <= 0) return; const p = proj([lon, lat]); if (!p) return;
    const x = clamp(p[0], 130, 950), y = clamp(p[1], 560, 1250);
    flag(code, x - 55, y - 150, 110, k); L(x, y + 0, name, { size: 34, color: '#fff', a: k });
    const r = clamp((t - wordT(14, w) - 0.5) / 0.6); if (r > 0) alpha(r, () => { ctx.fillStyle = REDT; ctx.beginPath(); const ay = y + 30 + r * 20; ctx.moveTo(x - 20, ay); ctx.lineTo(x + 20, ay); ctx.lineTo(x, ay + 30); ctx.closePath(); ctx.fill(); }); }));
  // Spain import arrows being cut
  const ke = pop(t, tCm - 0.1, 0.4);
  if (ke > 0) { const sp = proj([-3.7, 40.2]);
    [[-30, -1, 1.0], [40, 1, 0.6], [-1, -40, 0.3], [70, -30, 0.8], [-40, 40, 0.15]].forEach(([dx, dy, ph], i) => { const ang = Math.atan2(dy, dx), d0 = 600, d1 = 110;
      const cut = clamp((t - tNo) / 0.4); const prog = ((t * 0.7 + ph) % 1);
      const x0 = sp[0] + Math.cos(ang) * d0, y0 = sp[1] + Math.sin(ang) * d0, x1 = sp[0] + Math.cos(ang) * d1, y1 = sp[1] + Math.sin(ang) * d1;
      alpha(ke * (1 - cut * 0.7), () => { ctx.save(); ctx.strokeStyle = `rgba(${GOLD_RGB},0.6)`; ctx.lineWidth = 5; ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 60; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore();
        if (cut < 1) barrel(lerp(x0, x1, prog), lerp(y0, y1, prog), 34, 0.8, t); });
      if (cut > 0) cross(lerp(x0, x1, 0.55), lerp(y0, y1, 0.55), 22, REDT, 8, cut); });
    const kf = pop(t, tEs - 0.15, 0.4); flag('es', 460, 455, 160, kf);
    if (kf > 0) alpha(kf, () => { ctx.fillStyle = 'rgba(0,0,0,0.78)'; rr(150, 1200, 780, 140, 26); ctx.fill(); ctx.strokeStyle = REDT; ctx.lineWidth = 3; ctx.stroke(); L(540, 1240, 'ESPAÑA', { size: 50, color: '#fff' }); L(540, 1300, 'PRÁCTICAMENTE NO PRODUCE PETRÓLEO', { size: 36, color: REDT, a: pop(t, tNo - 0.2, 0.3) }); });
  }
};

// ============ AGUANTA ============
S.aguanta = (t, lt) => {
  bgBase(t);
  const tAg = wordT(17, 'aguantaría'), tSin = wordT(18, 'sin'), tIs = T0(19), tGe = wordT(19, 'geotérmica'), tFr = T0(20), tNu = wordT(20, 'nuclear'), tEs = wordT(21, 'españa'), tRe = wordT(21, 'renovables'), tMi = wordT(21, 'mitad');
  L(540, 290, '¿QUIÉN', { size: 60, color: '#fff', a: pop(t, T0(17), 0.3), ls: 3 });
  L(540, 375, 'AGUANTARÍA MEJOR?', { size: 82, color: GREEN, a: pop(t, tAg - 0.2, 0.35), ls: 2 });
  L(540, 460, 'LOS QUE YA NO DEPENDEN TANTO DE ÉL', { size: 36, color: 'rgba(255,255,255,0.75)', a: pop(t, tSin - 0.3, 0.3), ls: 2 });
  const rows = [[tIs, tGe, 'is', 'ISLANDIA', 'GEOTÉRMICA', volcanoIcon, 600], [tFr, tNu, 'fr', 'FRANCIA', 'NUCLEAR', atomIcon, 830], [tEs, tRe, 'es', 'ESPAÑA', 'RENOVABLES', sunWindIcon, 1060]];
  rows.forEach(([tc, ti, code, name, src2, ic, y]) => { const k = pop(t, tc - 0.15, 0.4); if (k <= 0) return; const ki = pop(t, ti - 0.2, 0.35);
    ctx.save(); ctx.translate((1 - eo(k)) * -120, 0);
    alpha(k, () => { ctx.fillStyle = 'rgba(92,209,139,0.07)'; rr(80, y - 100, 920, 200, 26); ctx.fill(); ctx.strokeStyle = `rgba(${GREEN_RGB},0.6)`; ctx.lineWidth = 3; ctx.stroke(); });
    flag(code, 115, y - 62, 165, k);
    L(320, y - 30, name, { size: 54, color: '#fff', align: 'left', a: k, ls: 2 });
    L(320, y + 35, src2, { size: 40, color: GREEN, align: 'left', a: ki, ls: 3 });
    if (ki > 0) ic(code === 'es' ? 640 : 880, y, 130 * back(ki), GREEN, t);
    ctx.restore(); });
  // Spain donut 57%
  const kd = pop(t, tRe - 0.1, 0.4);
  if (kd > 0) { const cx = 860, cy = 1060, fill = 0.57 * eio((t - tRe) / 1.1);
    alpha(kd, () => { ctx.lineWidth = 22; ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.arc(cx, cy, 70, 0, 7); ctx.stroke(); ctx.strokeStyle = GREEN; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, 70, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * fill); ctx.stroke();
      L(cx, cy, Math.round(fill * 100) + '%', { size: 46, color: '#fff' }); });
    L(540, 1210, 'MÁS DE LA MITAD DE LA ELECTRICIDAD DE ESPAÑA ES RENOVABLE', { size: 30, color: '#fff', a: pop(t, tMi - 0.3, 0.3) });
    alpha(pop(t, tMi, 0.3), () => src('Generación eléctrica renovable 2025: 57 %. Fuente: Red Eléctrica', 1265)); }
};

// ============ END ============
S.end = (t, lt) => {
  bgBase(t);
  const tTq = T0(22), tNo = wordT(22, 'no'), tDe = wordT(23, 'dependemos'), tPr = wordT(24, 'primero'), tCm = T0(25);
  L(540, 300, 'TRANQUILO', { size: 64, color: GREEN, a: pop(t, tTq, 0.3), ls: 6 });
  L(540, 390, 'NO SE VA A ACABAR MAÑANA', { size: 62, color: '#fff', a: pop(t, tNo - 0.2, 0.35), ls: 2 });
  // barrel refills
  const kb = pop(t, tTq, 0.4), lvl = 0.05 + 0.85 * eio((t - tTq) / 1.6);
  const aB = 1 - clamp((t - T0(24) + 0.2) / 0.4);
  if (aB > 0) alpha(kb * aB, () => { barrel(540, 700, 190, lvl, t);
    const kd = pop(t, tDe - 0.3, 0.4); alpha(kd, () => { L(540, 1000, 'PERO DEPENDEMOS DE ÉL', { size: 70, color: GOLD, ls: 2 }); L(540, 1070, 'MUCHO MÁS DE LO QUE PARECE', { size: 40, color: 'rgba(255,255,255,0.75)', ls: 3 }); });
    const icons = [carIcon, planeIcon, bottleIcon, pillIcon, tractorIcon, shirtIcon];
    icons.forEach((ic, i) => { const k = pop(t, tDe - 0.1 + i * 0.08, 0.35); if (k <= 0) return; const a = -Math.PI / 2 + i * Math.PI / 3 + t * 0.25; const x = 540 + Math.cos(a) * 300, y = 720 + Math.sin(a) * 200; alpha(k * 0.85, () => ic(x, y, 70 * back(k), GOLD)); });
  });
  // question
  const kq = pop(t, T0(24) - 0.1, 0.35);
  if (kq > 0) alpha(kq, () => {
    L(540, 560, '¿QUÉ ECHARÍAS', { size: 80, color: '#fff' }); L(540, 660, 'DE MENOS', { size: 80, color: '#fff' });
    L(540, 780, 'PRIMERO?', { size: 120, color: GOLD, a: pop(t, tPr - 0.2, 0.35) });
    const icons = [[carIcon, 'COCHE'], [planeIcon, 'VIAJAR'], [bottleIcon, 'PLÁSTICO'], [pillIcon, 'MEDICINAS']];
    icons.forEach(([ic, nm], i) => { const k = pop(t, T0(24) + 0.2 + i * 0.12, 0.35); const x = 165 + i * 250, y = 1000; alpha(k, () => { ctx.fillStyle = 'rgba(212,175,55,0.08)'; rr(x - 105, y - 95, 210, 220, 20); ctx.fill(); ctx.strokeStyle = 'rgba(212,175,55,0.5)'; ctx.lineWidth = 2; ctx.stroke(); }); ic(x, y - 15, 100 * back(k), GOLD); L(x, y + 82, nm, { size: 30, color: '#fff', a: k }); });
    L(540, 1250, 'TE LEO EN COMENTARIOS 👇', { size: 46, color: 'rgba(255,255,255,0.9)', a: pop(t, tCm, 0.3), ls: 3 });
  });
  const lk = eo((t - LOGO) / 0.3);
  if (lk > 0) { ctx.save(); ctx.globalAlpha = lk; ctx.fillStyle = 'rgba(0,0,0,0.85)'; ctx.fillRect(0, 1380, W, 230); ctx.font = '700 150px Osw'; ctx.letterSpacing = '24px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = GOLD; ctx.shadowBlur = 30; ctx.fillStyle = GOLD; ctx.fillText('DATUM', 552, 1495); ctx.restore(); }
};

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
