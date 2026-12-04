const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('console', (m) => console.log('console:', m.text())); p.on('pageerror', (e) => console.log('err:', e.message));
  const keys = ["flat", "clay", "anime", "paper", "crayon", "cat", "retro", "chibi", "pixel"];
  for (const k of keys) { await p.goto('file://' + __dirname + '/gaya.html?k=' + k); await p.evaluate(() => window.SIAP); const el = await p.$('#g_' + k); await el.screenshot({ path: __dirname + '/g_' + k + '.png' }); }
  console.log('ok', keys.join(','));
  await b.close();
})();
