const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + __dirname + '/anim.html'); await p.evaluate(async () => { await document.fonts.load('700 50px Osw'); await document.fonts.load('800 50px Inter'); await document.fonts.ready; await window.READY; });
  await p.waitForTimeout(300);
  const times = process.argv.slice(2).map(Number);
  console.log('duration', await p.evaluate(() => window.DURATION), JSON.stringify(await p.evaluate(() => Object.fromEntries(window.ORDER.map(k => [k, [window.SCENES[k].start.toFixed(2), window.SCENES[k].end.toFixed(2)]])))));
  for (const t of times) {
    const t0 = Date.now(); const key = await p.evaluate(t => window.render(t), t);
    await p.locator('canvas').screenshot({ path: `still_${String(t).padStart(6, '0')}.png` });
    console.log(t, key, Date.now() - t0, 'ms');
  }
  console.log(errs.join('\n')); await b.close();
})();
