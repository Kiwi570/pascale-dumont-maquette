import { chromium } from 'playwright';
import { demarrerServeur } from '../_audit/serveur.mjs';
const srv = await demarrerServeur(process.cwd());
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
// 1. tâches longues au défilement, processeur ralenti
{
  const ctx = await b.newContext({ viewport: { width: 1366, height: 768 } });
  const p = await ctx.newPage();
  await p.addInitScript(() => { window.__lt = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push([Math.round(e.startTime), Math.round(e.duration), Math.round(scrollY)]); }).observe({ type: 'longtask', buffered: true }); });
  const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await p.goto(srv.adresse + '/'); await p.waitForTimeout(6000);
  const t0 = await p.evaluate(() => performance.now());
  await p.mouse.move(683, 400);
  for (let i = 0; i < 60; i++) { await p.mouse.wheel(0, 240); await p.waitForTimeout(110); }
  const mk = await p.evaluate(() => window.__m); console.log(JSON.stringify(mk));
  const lt = await p.evaluate((t0) => window.__lt.filter((x) => x[0] > t0 - 50), t0);
  const pos = await p.evaluate(() => [...document.querySelectorAll('main > section, main > *')].map((s) => [s.id || s.className.slice(0, 20), Math.round(s.getBoundingClientRect().top + scrollY)]));
  console.log('longues', JSON.stringify(lt)); console.log('sections', JSON.stringify(pos));
  await ctx.close();
}
await b.close(); await srv.fermer();
