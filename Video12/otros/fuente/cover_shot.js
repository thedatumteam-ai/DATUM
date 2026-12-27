const { chromium } = require('playwright');
(async () => { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + __dirname + '/cover.html');
  await p.evaluate(async () => { await document.fonts.load('700 50px Osw'); await document.fonts.load('600 50px Inter'); await document.fonts.ready; await window.READY; window.drawCover(); });
  await p.locator('canvas').screenshot({ path: __dirname + '/portada.png' }); await b.close(); })();
