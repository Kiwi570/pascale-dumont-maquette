import { chromium } from 'playwright';
import { demarrerServeur } from '../_audit/serveur.mjs';
const srv = await demarrerServeur(process.cwd());
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
for (const chemin of ['/', '/qui-suis-je', '/la-sophrologie', '/entreprises', '/tarifs-rendez-vous']) {
  const p = await b.newPage({ viewport: { width: 1366, height: 768 } });
  const err = []; p.on('pageerror', (e) => err.push(e.message)); p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') err.push(m.type() + ': ' + m.text()); });
  await p.goto(srv.adresse + chemin); await p.waitForTimeout(3500);
  const info = await p.evaluate(async () => {
    const H = document.documentElement.scrollHeight;
    for (let y = 0; y < H; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
    await new Promise((r) => setTimeout(r, 1200));
    const eau = document.querySelector('.citation.eau');
    return { eau: eau ? eau.className : null, puces: document.querySelectorAll('.puce').length, resp: document.querySelectorAll('[data-respirer]').length };
  });
  // essais d'interaction
  if (info.puces) { await p.evaluate(() => window.scrollTo(0, document.querySelector('#besoins').offsetTop)); await p.waitForTimeout(400); await p.click('.puce[data-domaine="sommeil"]'); await p.waitForTimeout(900); info.reponse = await p.evaluate(() => document.querySelector('.reponse.actif')?.dataset.reponse); }
  if (info.resp) { await p.evaluate(() => document.querySelector('[data-respirer]').scrollIntoView({ block: 'center' })); await p.waitForTimeout(400); await p.click('[data-respirer]'); await p.waitForTimeout(2500); info.consigne = await p.evaluate(() => [document.querySelector('[data-respiration-consigne]').textContent, document.querySelector('[data-respiration-compte]').textContent, document.querySelector('.respiration-liquide').getAttribute('transform')]); }
  console.log(chemin, JSON.stringify(info), err.slice(0, 5));
  await p.close();
}
await b.close(); await srv.fermer();
