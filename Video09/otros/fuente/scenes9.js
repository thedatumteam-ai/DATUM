const FL = {};
window.READY = Promise.all(['es','de','pt','cz','nl','at','it'].map(c => new Promise(r => { const im = new Image(); im.onload = () => { FL[c] = im; r(); }; im.onerror = r; im.src = 'flags/' + c + '.svg'; })));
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


// ---------- Vídeo 09 · ¿Cuántos años tardarías en comprarte un piso? ----------
const YRS = { ESP: 10.5, DEU: 10.0, NLD: 8.9, AUT: 8.6, ITA: 6.9, PRT: 16.1, CZE: 18.1 };
const fmt = v => v.toFixed(1).replace('.', ',');
const yrCol = (y, a = 1) => { const k = clamp((y - 6) / 12); const c = k < 0.5 ? [lerp(92, 212, k * 2), lerp(209, 175, k * 2), lerp(139, 55, k * 2)] : [lerp(212, 224, k * 2 - 1), lerp(175, 69, k * 2 - 1), lerp(55, 58, k * 2 - 1)]; return `rgba(${c.map(Math.round).join(',')},${a})`; };
const thousands = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

function houseIcon(x, y, s, col, fillK = 0) {
  scaled(x, y, s / 100, () => {
    ctx.lineJoin = 'round'; ctx.lineWidth = 6; ctx.strokeStyle = col;
    ctx.beginPath(); ctx.moveTo(-62, -8); ctx.lineTo(0, -62); ctx.lineTo(62, -8); ctx.lineTo(48, -8); ctx.lineTo(48, 56); ctx.lineTo(-48, 56); ctx.lineTo(-48, -8); ctx.closePath();
    if (fillK > 0) { ctx.save(); ctx.clip(); ctx.fillStyle = `rgba(${GOLD_RGB},0.28)`; ctx.fillRect(-70, 56 - 125 * fillK, 140, 125 * fillK); ctx.restore(); }
    ctx.stroke();
    ctx.fillStyle = col; ctx.fillRect(-14, 20, 28, 36);
    ctx.strokeRect(-36, 2, 18, 16); ctx.strokeRect(18, 2, 18, 16);
    ctx.fillRect(28, -50, 12, 26);
  });
}
function bill(x, y, w, h, txt) {
  ctx.save(); ctx.fillStyle = 'rgba(24,22,14,0.95)'; rr(x - w / 2, y - h / 2, w, h, 6); ctx.fill();
  ctx.strokeStyle = GOLD; ctx.lineWidth = 3; ctx.stroke();
  ctx.strokeStyle = `rgba(${GOLD_RGB},0.4)`; ctx.lineWidth = 1.5; rr(x - w / 2 + 6, y - h / 2 + 5, w - 12, h - 10, 4); ctx.stroke();
  ctx.restore(); if (txt) L(x, y + 1, txt, { size: h * 0.6, color: GOLD });
}
function card(x, y, w, h, col = `rgba(${GOLD_RGB},0.55)`, fill = 'rgba(0,0,0,0.6)') { ctx.save(); ctx.fillStyle = fill; rr(x, y, w, h, 22); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
function arrowUp(x, y, s, col) { ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y - s); ctx.lineTo(x + s * 0.8, y); ctx.lineTo(x + s * 0.3, y); ctx.lineTo(x + s * 0.3, y + s); ctx.lineTo(x - s * 0.3, y + s); ctx.lineTo(x - s * 0.3, y); ctx.lineTo(x - s * 0.8, y); ctx.closePath(); ctx.fill(); ctx.restore(); }
function arrowDown(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI); arrowUp(0, 0, s, col); ctx.restore(); }
const SRC = 'Precios: Deloitte Property Index 2026 · Sueldo neto medio: Eurostat 2025';

const S = {};

// ============ HOOK ============
S.hook = (t, lt) => {
  bgBase(t);
  const tEs = wordT(1, 'españa'), tNi = wordT(1, 'ni'), tAl = wordT(2, 'alemania'), tCa = wordT(2, 'caros,'), tMe = wordT(2, 'menos.'), tEx = T0(3);
  // title from frame 0
  const kt = pop(t, 0, 0.35);
  scaled(540, 300, lerp(1.25, 1, eo(kt)), () => { L(0, -45, '¿CUÁNTOS AÑOS TARDARÍAS', { size: 62, color: '#fff', a: kt, ls: 2 }); L(0, 45, 'EN COMPRARTE UN PISO?', { size: 66, color: GOLD, a: kt, ls: 2 }); });
  const aA = 1 - clamp((t - tAl + 0.25) / 0.35); // part A fades when Alemania arrives
  if (aA > 0) alpha(aA, () => {
    // counter
    const n = 10.5 * eio((t - 0.05) / Math.max(0.6, T1(0) - 0.1));
    const punch = 1 + 0.18 * (1 - eo((t - T1(0) + 0.1) / 0.3)) * (t > T1(0) - 0.1 ? 1 : 0);
    const g = ctx.createRadialGradient(540, 690, 30, 540, 690, 420); g.addColorStop(0, `rgba(${GOLD_RGB},0.16)`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 380, W, 700);
    scaled(540, 680, punch, () => { ctx.save(); ctx.shadowColor = `rgba(${GOLD_RGB},0.8)`; ctx.shadowBlur = 40; L(0, 0, fmt(n), { size: 260, color: GOLD }); ctx.restore(); });
    L(540, 850, 'AÑOS', { size: 80, color: '#fff', ls: 14 });
    // year blocks
    for (let i = 0; i < 11; i++) { const k = clamp(n - i); const x = 90 + i * 83, y = 960; ctx.save(); ctx.strokeStyle = `rgba(${GOLD_RGB},0.6)`; ctx.lineWidth = 2; rr(x, y, 70, 70, 10); ctx.stroke(); if (k > 0) { ctx.fillStyle = GOLD; rr(x, y, 70 * k, 70, 10); ctx.fill(); } ctx.restore(); }
    L(540, 1065, 'CADA CUADRO = 1 AÑO DE SUELDO ÍNTEGRO', { size: 28, color: 'rgba(255,255,255,0.6)', font: 'Inter', w: 600, a: pop(t, T1(0), 0.3) });
    flag('es', 70, 480, 130, pop(t, tEs - 0.15, 0.35));
    const kh = pop(t, wordT(1, 'piso') - 0.2, 0.4); if (kh > 0) alpha(kh, () => houseIcon(935, 545, 140 * back(kh), GOLD, 0.6));
    stamp(540, 1220, 'SIN GASTAR NI 1 €', pop(t, tNi - 0.1, 0.3), RED2, -0.06, 70);
  });
  // part B: Alemania teaser
  const kB = pop(t, tAl - 0.15, 0.4);
  if (kB > 0) alpha(kB, () => {
    card(90, 520, 420, 560); card(570, 520, 420, 560, `rgba(${GREEN_RGB},0.7)`);
    flag('es', 210, 560, 180, 1); flag('de', 690, 560, 180, kB);
    L(300, 760, 'ESPAÑA', { size: 50, color: '#fff' }); L(780, 760, 'ALEMANIA', { size: 50, color: '#fff' });
    L(300, 880, '10,5', { size: 120, color: GOLD }); L(300, 970, 'AÑOS', { size: 40, color: 'rgba(255,255,255,0.7)', ls: 6 });
    const kc = pop(t, tCa - 0.3, 0.35);
    alpha(kc, () => { arrowUp(650, 845, 32, REDT); L(800, 850, 'PISOS MÁS CAROS', { size: 38, color: REDT }); });
    const km = pop(t, tMe - 0.2, 0.35);
    alpha(km, () => { arrowDown(650, 950, 32, GREEN); L(800, 955, 'TARDAN MENOS', { size: 42, color: GREEN }); });
    alpha(pop(t, tEx - 0.1, 0.3), () => L(540, 1220, 'TE LO EXPLICO 👇', { size: 56, color: '#fff', ls: 3 }));
  });
};

// ============ CUENTA ============
S.cuenta = (t, lt) => {
  bgBase(t);
  const t70 = wordT(4, '70'), tPr = wordT(4, '285.000'), tSu = wordT(5, 'sueldo'), t27 = wordT(5, '27.000'), tDz = T0(6), tCo = wordT(7, 'comer,'), tLu = wordT(7, 'luz,'), tNa = wordT(7, 'nada.');
  flag('es', 90, 230, 110, pop(t, T0(4), 0.35));
  L(560, 270, 'LA CUENTA EN ESPAÑA', { size: 60, color: '#fff', a: pop(t, T0(4), 0.35), ls: 3 });
  // house + price
  const kh = pop(t, T0(4) + 0.1, 0.45);
  const fillK = clamp((t - tDz) / Math.max(0.8, T1(6) - tDz));
  if (kh > 0) alpha(kh, () => { houseIcon(320, 700, 380 * back(kh), GOLD, fillK); });
  alpha(pop(t, t70 - 0.2, 0.3), () => L(320, 770, '70 m²', { size: 56, color: '#fff' }));
  const kp = pop(t, tPr - 0.25, 0.35);
  if (kp > 0) alpha(kp, () => { card(590, 450, 420, 200); L(800, 500, 'PISO NUEVO', { size: 34, color: 'rgba(255,255,255,0.7)', ls: 4 }); L(800, 585, thousands(285000 * eio((t - tPr + 0.25) / 0.9)) + ' €', { size: 80, color: GOLD }); });
  const ks = pop(t, tSu - 0.2, 0.35);
  if (ks > 0) alpha(ks, () => { card(590, 690, 420, 200, `rgba(${GREEN_RGB},0.7)`); L(800, 740, 'SUELDO NETO', { size: 34, color: 'rgba(255,255,255,0.7)', ls: 4 }); L(800, 820, (t > t27 - 0.2 ? thousands(27000 * eio((t - t27 + 0.2) / 0.7)) : '…') + ' €', { size: 74, color: GREEN }); L(800, 862, 'AL AÑO', { size: 26, color: 'rgba(255,255,255,0.6)', ls: 4, a: pop(t, t27, 0.3) }); });
  // bill stack: 10.5 salaries fill the house price
  const kd = pop(t, tDz - 0.2, 0.3);
  if (kd > 0) alpha(kd, () => {
    const n = 10.5 * fillK;
    for (let i = 0; i < 11; i++) { const k = clamp(n - i); if (k <= 0) break; const x = 120 + i * 82; alpha(eo(k * 2), () => bill(x + 40, 1030 - (1 - eo(k)) * 30, 74 * (i === 10 ? Math.min(1, k * 2) * 0.5 + 0.5 : 1), 110, i === 10 ? '½' : String(i + 1))); }
    L(540, 1130, fmt(n) + ' SUELDOS ENTEROS = 1 PISO', { size: 46, color: '#fff', a: pop(t, tDz, 0.3) });
  });
  // sin comer / luz / nada
  [[tCo, 'COMER', 220], [tLu, 'LUZ', 540], [tNa, 'NADA', 860]].forEach(([tt, txt, x]) => { const k = pop(t, tt - 0.25, 0.3); if (k <= 0) return; alpha(k, () => { card(x - 140, 1215, 280, 110, `rgba(${RED_RGB},0.6)`); L(x, 1272, txt, { size: 52, color: '#fff' }); ctx.fillStyle = REDT; ctx.fillRect(x - 110, 1268, 220 * eio((t - tt) / 0.3), 7); }); });
  alpha(pop(t, T0(4) + 0.5, 0.4), () => src(SRC, 1370));
};

// ============ ESPAÑA vs ALEMANIA ============
S.ale = (t, lt) => {
  bgBase(t);
  const tAl = wordT(8, 'alemania'), t364 = wordT(8, '364.000'), t80 = wordT(9, '80.000'), t365 = wordT(10, '36.500'), tDz = wordT(11, 'diez'), tMe = wordT(11, 'menos');
  const xE = 330, xD = 770;
  flag('es', xE - 85, 230, 170, 1); L(xE, 400, 'ESPAÑA', { size: 46, color: '#fff' });
  const kD = pop(t, tAl - 0.15, 0.35); flag('de', xD - 85, 230, 170, kD); L(xD, 400, 'ALEMANIA', { size: 46, color: '#fff', a: kD });
  L(550, 310, 'VS', { size: 60, color: GOLD, a: kD });
  const row = (y, name, k) => { alpha(k, () => { ctx.fillStyle = `rgba(${GOLD_RGB},0.25)`; ctx.fillRect(90, y - 70, 900, 2); L(540, y - 40, name, { size: 30, color: 'rgba(255,255,255,0.6)', ls: 5 }); }); };
  // row 1: price
  row(560, 'PISO NUEVO DE 70 m²', 1);
  L(xE, 610, '285.000 €', { size: 72, color: GOLD });
  const kp = pop(t, t364 - 0.25, 0.35); alpha(kp, () => L(xD, 610, thousands(364000 * eio((t - t364 + 0.25) / 0.8)) + ' €', { size: 72, color: REDT }));
  stamp(xD, 700, '+80.000 €', pop(t, t80 - 0.2, 0.3), RED2, -0.05, 44);
  // row 2: salary
  const k2 = pop(t, T0(10) - 0.1, 0.35);
  row(860, 'SUELDO NETO AL AÑO', k2);
  alpha(k2, () => L(xE, 910, '27.000 €', { size: 72, color: GOLD }));
  const ks = pop(t, t365 - 0.25, 0.35); alpha(ks, () => L(xD, 910, thousands(36500 * eio((t - t365 + 0.25) / 0.8)) + ' €', { size: 72, color: GREEN }));
  // row 3: years
  const k3 = pop(t, tDz - 0.3, 0.35);
  row(1160, 'AÑOS DE SUELDO', k3);
  alpha(k3, () => { L(xE, 1220, '10,5', { size: 110, color: GOLD }); L(xD, 1220, '10,0', { size: 110, color: GREEN }); });
  stamp(xD, 1325, 'MENOS', pop(t, tMe - 0.2, 0.3), GREEN, -0.08, 44);
  alpha(k3, () => src(SRC, 1390));
};

// ============ MAPA ============
S.mapa = (t, lt) => {
  bgBase(t, '#060606');
  const at = {
    ESP: SC.mapa.start - 1, DEU: SC.mapa.start - 1,
    NLD: wordT(12, 'países'), AUT: wordT(12, 'austria,'), ITA: wordT(13, 'italia,'), PRT: wordT(14, 'portugal?'), CZE: wordT(16, 'chequia.')
  };
  const POS = { ESP: [-3.7, 40.0, 'es'], DEU: [10.4, 51.0, 'de'], NLD: [5.4, 52.3, 'nl'], AUT: [14.3, 47.5, 'at'], ITA: [12.2, 42.6, 'it'], PRT: [-8.1, 39.7, 'pt'], CZE: [15.5, 49.8, 'cz'] };
  const zk = eio(lt / 2.5);
  const cam = { c: [lerp(3, 4.5, zk), lerp(46, 47, zk)], s: lerp(1150, 1500, zk), y: 870 };
  const proj = worldMap(cam, a3 => { if (!(a3 in YRS)) return null; const k = pop(t, at[a3] - 0.15, 0.4); if (k <= 0) return null; return { fill: yrCol(YRS[a3], 0.85 * k), stroke: '#fff', lw: 1.6, glow: k > 0.5 ? yrCol(YRS[a3], 0.6) : null }; });
  vignette();
  L(540, 260, 'AÑOS DE SUELDO PARA UN PISO', { size: 52, color: '#fff', ls: 2 });
  // legend
  alpha(pop(t, SC.mapa.start + 0.2, 0.4), () => { const x0 = 240, x1 = 840, y = 330; for (let i = 0; i <= 60; i++) { ctx.fillStyle = yrCol(6 + 12 * i / 60); ctx.fillRect(lerp(x0, x1, i / 60), y, (x1 - x0) / 60 + 1, 14); } L(x0 - 40, y + 7, '6', { size: 28, color: '#fff' }); L(x1 + 40, y + 7, '18', { size: 28, color: '#fff' }); });
  // labels on countries
  const off = { NLD: [-70, -40], AUT: [40, 35], ITA: [10, 30], CZE: [60, -25], DEU: [0, -10], PRT: [-45, -95], ESP: [20, 0] };
  Object.entries(POS).forEach(([a3, [lon, lat, code]]) => { const k = pop(t, at[a3] - 0.15, 0.4); if (k <= 0) return; const p = proj([lon, lat]); if (!p) return; const o = off[a3]; const x = p[0] + o[0], y = p[1] + o[1];
    alpha(k, () => { ctx.fillStyle = 'rgba(0,0,0,0.78)'; rr(x - 70, y - 38, 140, 76, 14); ctx.fill(); ctx.strokeStyle = yrCol(YRS[a3]); ctx.lineWidth = 3; ctx.stroke(); L(x, y + 2, fmt(YRS[a3]), { size: 52, color: yrCol(YRS[a3]) }); }); });
  // flag strip of the country being spoken
  const cur = ['NLD', 'AUT', 'ITA', 'PRT', 'CZE'].filter(a => t >= at[a] - 0.15);
  const big = { PRT: [T0(14), T1(15)], CZE: [T0(16), T1(17) + 0.5] };
  Object.entries(big).forEach(([a3, [a, b]]) => { const k = win(t, a - 0.1, b, 0.3); if (k <= 0) return; alpha(k, () => { card(140, 1170, 800, 200, yrCol(YRS[a3]), 'rgba(0,0,0,0.82)'); flag(POS[a3][2], 175, 1200, 180, k); L(620, 1225, a3 === 'PRT' ? 'PORTUGAL' : 'CHEQUIA', { size: 54, color: '#fff' }); L(620, 1305, fmt(YRS[a3]) + ' AÑOS', { size: 68, color: yrCol(YRS[a3]) }); }); });
  // small flags for NL / AT / IT
  [['NLD', 'nl'], ['AUT', 'at'], ['ITA', 'it']].forEach(([a3, c], i) => { const k = win(t, at[a3] - 0.15, T0(14) - 0.1, 0.3); if (k <= 0) return; flag(c, 200 + i * 250, 1215, 140, k); L(270 + i * 250, 1345, fmt(YRS[a3]), { size: 44, color: yrCol(YRS[a3]), a: k }); });
  if (cur.length) { const pt = POS.PRT; }
  // Portugal: price note
  const kpt = win(t, wordT(15, 'caros') - 0.3, T1(15) + 0.2, 0.3);
  if (kpt > 0) alpha(kpt, () => { card(160, 400, 760, 130, `rgba(${RED_RGB},0.6)`, 'rgba(0,0,0,0.82)'); L(540, 440, 'PISO NUEVO: 4.946 €/m² (ESPAÑA 4.071)', { size: 34, color: '#fff' }); L(540, 492, 'SUELDO NETO: 21.449 € (ESPAÑA 27.041)', { size: 34, color: REDT, a: pop(t, wordT(15, 'sueldos,') - 0.2, 0.3) }); });
  stamp(800, 450, 'EL PEOR', pop(t, wordT(16, 'peor') - 0.15, 0.3) * (1 - clamp((t - T1(17)) / 0.3)), RED2, -0.08, 56);
  alpha(pop(t, SC.mapa.start + 0.5, 0.4), () => src(SRC, 1405));
};

// ============ POR QUÉ ============
S.porque = (t, lt) => {
  bgBase(t);
  const tA = T0(19), t9 = wordT(19, '9%.'), tSu = T0(20), t26 = wordT(20, '2,6%.'), tCo = T0(21), tDos = wordT(21, 'dos'), tMil = wordT(21, 'mil'), tEu = T0(22);
  L(540, 290, '¿POR QUÉ?', { size: 110, color: GOLD, a: pop(t, T0(18) - 0.05, 0.3), ls: 4 });
  const aC = 1 - clamp((t - tCo + 0.2) / 0.35);
  if (aC > 0) alpha(aC, () => {
    const x0 = 170, x1 = 900, y0 = 1150, yTop = 520; const kx = pop(t, tA - 0.1, 0.4);
    alpha(kx, () => { ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, yTop - 20); ctx.lineTo(x0, y0); ctx.lineTo(x1 + 30, y0); ctx.stroke(); L(x0, y0 + 40, '2024', { size: 34, color: 'rgba(255,255,255,0.7)' }); L(x1, y0 + 40, '2025', { size: 34, color: 'rgba(255,255,255,0.7)' }); L(540, 420, 'EN ESPAÑA, EN UN AÑO', { size: 40, color: 'rgba(255,255,255,0.75)', ls: 3 }); });
    const line = (pct, col, at, lab) => { const k = eio((t - at) / 0.9); if (k <= 0) return; const yE = y0 - 60 - pct / 9 * (y0 - yTop - 120); const xe = lerp(x0, x1, k), ye = lerp(y0 - 60, yE, k);
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.beginPath(); ctx.moveTo(x0, y0 - 60); ctx.lineTo(xe, ye); ctx.stroke(); ctx.restore(); glowDot(xe, ye, 10, col === REDT ? RED_RGB : GREEN_RGB, 1);
      if (k > 0.6) alpha((k - 0.6) / 0.4, () => { L(xe - 10, ye - 70, lab[0], { size: 76, color: col, align: 'right' }); L(xe - 10, ye - 15, lab[1], { size: 32, color: '#fff', align: 'right', ls: 3 }); }); };
    line(8.88, REDT, t9 - 0.6, ['+8,9 %', 'PRECIO DEL PISO NUEVO']);
    line(2.6, GREEN, t26 - 0.6, ['+2,6 %', 'SUELDO NETO']);
  });
  // construction: 1000 people, 2 homes
  const kB = pop(t, tCo - 0.1, 0.4);
  if (kB > 0) alpha(kB, () => {
    L(540, 440, 'SE CONSTRUYE POQUÍSIMO', { size: 62, color: '#fff', ls: 2 });
    const cols = 40, rows = 25, gx = 22, x0 = 540 - (cols - 1) * gx / 2, y0 = 560;
    const shown = 1000 * eio((t - tCo) / 1.0);
    ctx.save(); for (let i = 0; i < 1000; i++) { if (i >= shown) break; const x = x0 + (i % cols) * gx, y = y0 + Math.floor(i / cols) * gx; ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); } ctx.restore();
    const kh = pop(t, tDos - 0.2, 0.4);
    if (kh > 0) [[x0 + 13 * gx, y0 + 8 * gx], [x0 + 27 * gx, y0 + 16 * gx]].forEach(([x, y]) => { const g = ctx.createRadialGradient(x, y, 5, x, y, 90); g.addColorStop(0, `rgba(${GOLD_RGB},${0.5 * kh})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(x - 90, y - 90, 180, 180); houseIcon(x, y, 70 * back(kh), GOLD, 1); });
    L(540, 1150, '1.000 HABITANTES', { size: 44, color: 'rgba(255,255,255,0.8)', a: pop(t, tMil - 0.2, 0.3), ls: 3 });
    L(540, 1215, '1,6 VIVIENDAS NUEVAS AL AÑO', { size: 54, color: GOLD, a: kh });
    stamp(540, 1320, 'DE LO MÁS BAJO DE EUROPA', pop(t, tEu - 0.1, 0.3), RED2, -0.04, 46);
    alpha(kh, () => src('Viviendas terminadas por 1.000 habitantes en 2025: 1,64. Fuente: Deloitte Property Index 2026', 1400));
  });
  alpha(pop(t, tA, 0.3) * aC, () => src('Precio: Deloitte Property Index 2026 · Sueldo: Eurostat 2024–2025', 1400));
};

// ============ CIERRE ============
S.cierre = (t, lt) => {
  bgBase(t, '#060606');
  const tMe = wordT(23, 'media.'), tMa = wordT(24, 'madrid'), t16 = wordT(24, 'dieciséis'), tBa = wordT(25, 'barcelona,'), t21 = wordT(25, 'veintiuno.'), tQ = T0(26), tCm = T0(27);
  const aM = 1 - clamp((t - tQ + 0.2) / 0.35);
  if (aM > 0) alpha(aM, () => {
    const zk = eio(lt / 1.6);
    const proj = worldMap({ c: [lerp(-2, -1.0, zk), 40.2], s: lerp(2600, 3600, zk), y: 860 }, a3 => a3 === 'ESP' ? { fill: yrCol(10.5, 0.55), stroke: '#fff', lw: 2 } : null);
    vignette();
    L(540, 280, 'Y ESTO ES LA MEDIA', { size: 66, color: '#fff', a: pop(t, T0(23), 0.3), ls: 3 });
    const kesp = pop(t, tMe - 0.2, 0.3);
    alpha(kesp * (1 - clamp((t - tMa + 0.2) / 0.3)), () => { L(540, 380, 'ESPAÑA: 10,5 AÑOS', { size: 56, color: GOLD }); });
    alpha(pop(t, T0(24), 0.3), () => L(540, 380, 'CON EL SUELDO MEDIO ESPAÑOL', { size: 40, color: 'rgba(255,255,255,0.75)', ls: 2 }));
    const city = (lon, lat, name, at, tn, yrs, dx, dy) => { const k = pop(t, at - 0.15, 0.35); if (k <= 0) return; const p = proj([lon, lat]); glowDot(p[0], p[1], 14, RED_RGB, k); ring(p[0], p[1], 30 + (t * 40) % 40, RED_RGB, 0.8 * (1 - ((t * 40) % 40) / 40)); const x = p[0] + dx, y = p[1] + dy;
      alpha(k, () => { card(x - 170, y - 85, 340, 170, yrCol(yrs), 'rgba(0,0,0,0.82)'); L(x, y - 40, name, { size: 44, color: '#fff' }); const v = yrs * eio((t - tn + 0.2) / 0.8); L(x, y + 30, (t > tn - 0.2 ? fmt(v) : '…') + ' AÑOS', { size: 62, color: yrCol(yrs) }); }); };
    city(-3.70, 40.42, 'MADRID', tMa, t16, 15.9, -130, 330);
    city(2.17, 41.39, 'BARCELONA', tBa, t21, 20.8, -80, 250);
    alpha(pop(t, tMa, 0.3), () => src('Madrid 6.135 €/m² · Barcelona 8.037 €/m² (Deloitte) ÷ sueldo neto medio de España (Eurostat)', 1400));
  });
  const kq = pop(t, tQ - 0.1, 0.35);
  if (kq > 0) alpha(kq, () => {
    L(540, 520, '¿CUÁNTOS AÑOS', { size: 96, color: '#fff' }); L(540, 630, 'TE COSTARÍA', { size: 96, color: '#fff' });
    L(540, 770, 'A TI?', { size: 150, color: GOLD, a: pop(t, T1(26) - 0.55, 0.35) });
    const kh = pop(t, tQ + 0.3, 0.4); alpha(kh, () => houseIcon(540, 1020, 230 * back(kh), GOLD, 0.5 + 0.3 * Math.sin(t * 2)));
    L(540, 1250, 'TE LEO EN COMENTARIOS 👇', { size: 50, color: 'rgba(255,255,255,0.9)', a: pop(t, tCm, 0.3), ls: 3 });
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
