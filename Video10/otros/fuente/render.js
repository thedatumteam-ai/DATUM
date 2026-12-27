const { chromium } = require('playwright'); const fs = require('fs');
const FPS = 30, WORKERS = 4, OUT = __dirname + '/frames';
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const mk = async () => { const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
    p.on('pageerror', e => console.error('ERR', e.message));
    await p.goto('file://' + __dirname + '/anim.html');
    await p.evaluate(async () => { await document.fonts.load('700 50px Osw'); await document.fonts.load('800 50px Inter'); await document.fonts.load('600 50px Inter'); await document.fonts.ready; await window.READY; });
    return p; };
  const p0 = await mk();
  const dur = await p0.evaluate(() => window.DURATION);
  fs.writeFileSync(__dirname + '/scenes.json', JSON.stringify(await p0.evaluate(() => ({ SC: window.SCENES, LOGO: window.LOGO_T, END: window.DURATION }))));
  const N = Math.ceil(dur * FPS); console.log('frames', N);
  const pages = [p0]; for (let i = 1; i < WORKERS; i++) pages.push(await mk());
  let done = 0; const t0 = Date.now();
  await Promise.all(pages.map(async (p, w) => {
    for (let f = w; f < N; f += WORKERS) {
      const data = await p.evaluate(t => { window.render(t); return document.getElementById('c').toDataURL('image/jpeg', 0.95); }, f / FPS);
      fs.writeFileSync(`${OUT}/f${String(f).padStart(5, '0')}.jpg`, Buffer.from(data.split(',')[1], 'base64'));
      if (++done % 300 === 0) console.log(done, '/', N, ((Date.now() - t0) / 1000).toFixed(0) + 's');
    }
  }));
  await b.close(); console.log('done', ((Date.now() - t0) / 1000).toFixed(0) + 's');
})();
