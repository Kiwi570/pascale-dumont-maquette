import { chromium } from 'playwright';
import { demarrerServeur } from '../_audit/serveur.mjs';
const srv = await demarrerServeur(process.cwd());
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const cas = [['/', 844, 390, true], ['/entreprises', 320, 568, true], ['/qui-suis-je', 320, 568, true], ['/entreprises', 320, 568, false], ['/qui-suis-je', 320, 568, false], ['/', 390, 844, true], ['/', 1366, 768, true]];
for (const [u, w, h, js] of cas) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, javaScriptEnabled: js, hasTouch: w < 900, isMobile: w < 900 });
  const p = await ctx.newPage(); await p.goto(srv.adresse + u); await p.waitForTimeout(js ? 4000 : 800);
  const r = await p.evaluate(() => { const vh = innerHeight; const barre = document.querySelector('.barre-mobile, [data-barre]'); const bb = barre && getComputedStyle(barre).display !== 'none' ? barre.getBoundingClientRect().top : vh;
    return { bas: Math.round(bb), el: [...document.querySelectorAll('#debut *')].filter((e) => e.children.length === 0 || e.matches('p,h1,a,.info-cle')).filter((e) => e.matches('h1, p, .bouton, a.bouton, .info-cle, .hero-preuve')).map((e) => [e.className.slice(0, 26) || e.tagName, Math.round(e.getBoundingClientRect().top), Math.round(e.getBoundingClientRect().bottom), getComputedStyle(e).display === 'none' ? 'X' : '']).filter((x) => x[3] !== 'X') }; });
  console.log(u, w + 'x' + h, js ? 'js' : 'sansJs', 'bas visible', r.bas, JSON.stringify(r.el));
  await ctx.close();
}
await b.close(); await srv.fermer();
