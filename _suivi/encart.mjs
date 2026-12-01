import { chromium } from 'playwright';
import { demarrerServeur } from '../_audit/serveur.mjs';
const srv = await demarrerServeur(process.cwd());
const b = await chromium.launch();
for (const [w, h] of [[320, 568], [390, 844], [844, 390], [768, 1024], [1366, 768], [1000, 560]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } }); await p.goto(srv.adresse + '/'); await p.waitForTimeout(2500);
  await p.evaluate(() => document.querySelector('#cabinet').scrollIntoView()); await p.waitForTimeout(1500);
  console.log(w + 'x' + h, JSON.stringify(await p.evaluate(() => { const f = document.querySelector('.cabinet-photo'), m = f.querySelector('.mention-ia'), s = document.querySelector('.cabinet-fond'); const r = (e) => { const x = e.getBoundingClientRect(); return [Math.round(x.left), Math.round(x.width), Math.round(x.height)]; }; return { scene: r(s), encart: r(f), mention: r(m), part: Math.round(100 * s.getBoundingClientRect().width * Math.min(innerHeight, s.getBoundingClientRect().height) / innerWidth / innerHeight) }; })));
  await p.close();
}
await b.close(); await srv.fermer();
