import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
import fs from 'fs';
const [,, outDir, ...shots] = process.argv;
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage();
page.on('pageerror', e => console.error('ERR', e.message));
page.on('console', m => { if (m.type() === 'error') console.error('CONSOLE', m.text()); });
for (const s of shots) {
  const [name, q = ''] = s.split('?');
  const t = Date.now();
  await page.goto(`http://127.0.0.1:8123/index.html?shot=${name}&${q}`);
  await page.waitForFunction(() => window.__done, null, { timeout: 600000 });
  const d = await page.evaluate(() => window.__result);
  fs.writeFileSync(`${outDir}/${name}.jpg`, Buffer.from(d.split(',')[1], 'base64'));
  console.log(name, ((Date.now() - t) / 1000).toFixed(1) + 's');
}
await browser.close();
