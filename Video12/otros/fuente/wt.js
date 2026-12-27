const { chromium } = require('playwright');
(async () => { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage();
  await p.goto('file://' + __dirname + '/anim.html'); await p.waitForTimeout(300);
  require('fs').writeFileSync(__dirname + '/wt.json', JSON.stringify(await p.evaluate(() => WT))); await b.close(); })();
