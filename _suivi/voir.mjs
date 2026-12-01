/* Captures de travail : node _suivi/voir.mjs /chemin largeurxhauteur sortie.jpg [plein] [attente ms] */
import { chromium } from 'playwright';
import { demarrerServeur } from '../_audit/serveur.mjs';
const [,, chemin = '/', taille = '1440x900', sortie = '_suivi/capture.jpg', plein = 'plein', attente = '3500'] = process.argv;
const [w, h] = taille.split('x').map(Number);
const srv = await demarrerServeur(process.cwd());

const b = await chromium.launch();
const mobile = w < 760;
const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: mobile, isMobile: mobile });
const erreurs = [];
p.on('pageerror', (e) => erreurs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()); });
await p.goto(srv.adresse + chemin, { waitUntil: 'load' });
await p.waitForTimeout(+attente);
if (plein === 'plein') {
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < H; y += Math.round(h * 0.6)) { await p.evaluate((y) => window.scrollTo(0, y), y); await p.waitForTimeout(160); }
  await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(500);
}
await p.screenshot({ path: sortie, fullPage: plein === 'plein', type: 'jpeg', quality: 70 });
console.log('erreurs:', erreurs.slice(0, 8));
await b.close(); await srv.fermer(); process.exit(0);
