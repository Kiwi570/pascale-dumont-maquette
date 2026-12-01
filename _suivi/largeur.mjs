import { chromium } from 'playwright';
import { demarrerServeur } from '../_audit/serveur.mjs';
const srv = await demarrerServeur(process.cwd());
const b = await chromium.launch();
for (const chemin of process.argv.slice(2)) for (const w of [320, 360, 400, 768]) {
  const p = await b.newPage({ viewport: { width: w, height: 700 } });
  await p.goto(srv.adresse + chemin); await p.waitForTimeout(2500);
  const r = await p.evaluate(() => { const W = document.documentElement.clientWidth; const large = [...document.querySelectorAll('body *')].filter(e => e.getBoundingClientRect().right > W + 1).slice(0, 4).map(e => e.tagName + '.' + e.className.baseVal ?? e.className); return { sw: document.documentElement.scrollWidth, W, large }; });
  console.log(chemin, w, JSON.stringify(r));
  await p.close();
}
await b.close(); await srv.fermer();
