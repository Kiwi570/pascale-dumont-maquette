import { chromium } from 'playwright';
const [,, entree, sortie] = process.argv;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
await p.goto('file://' + entree); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
await p.screenshot({ path: sortie, fullPage: true, type: 'jpeg', quality: 85 }); await b.close();
