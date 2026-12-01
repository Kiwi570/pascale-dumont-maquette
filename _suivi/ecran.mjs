import { chromium } from 'playwright';
import { demarrerServeur } from '../_audit/serveur.mjs';
const srv = await demarrerServeur(process.cwd());
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
// usage : node ecran.mjs chemin LxH sortie [selecteur-a-centrer]
const [,, u, taille, sortie, sel] = process.argv; const [w, h] = taille.split('x').map(Number);
const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 900, isMobile: w < 900, deviceScaleFactor: 1 });
const p = await ctx.newPage(); await p.goto(srv.adresse + u); await p.waitForTimeout(4000);
if (sel) { await p.evaluate((s) => document.querySelector(s).scrollIntoView({ block: 'center' }), sel); await p.waitForTimeout(2200); }
await p.screenshot({ path: sortie, type: 'jpeg', quality: 80 }); await ctx.close(); await b.close(); await srv.fermer();
