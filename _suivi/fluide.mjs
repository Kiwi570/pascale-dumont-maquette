import { chromium } from 'playwright';
import { demarrerServeur } from '../_audit/serveur.mjs';
const srv = await demarrerServeur(process.cwd());
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const [w, h] = (process.argv[2] || '1366x768').split('x').map(Number);
for (let essai = 0; essai < 2; essai++) {
  const ctx = await b.newContext({ viewport: { width: w, height: h } });
  const p = await ctx.newPage();
  await p.addInitScript(() => { window.__lt = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push([Math.round(e.startTime), Math.round(e.duration), Math.round(scrollY)]); }).observe({ type: 'longtask', buffered: true }); });
  await p.goto(srv.adresse + '/', { waitUntil: 'load' }); await p.waitForTimeout(4500);
  const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const t0 = await p.evaluate(() => { window.__im = []; let a = 0; const f = (t) => { if (a) window.__im.push(t - a); a = t; window.__raf = requestAnimationFrame(f); }; window.__raf = requestAnimationFrame(f); return performance.now(); });
  await p.mouse.move(w / 2, h / 2);
  for (let i = 0; i < 400; i++) { await p.mouse.wheel(0, 120); await p.waitForTimeout(45); if (i % 10 === 9 && await p.evaluate(() => scrollY + innerHeight >= document.documentElement.scrollHeight - 4)) break; }
  await p.waitForTimeout(500);
  const r = await p.evaluate((t0) => { cancelAnimationFrame(window.__raf); const im = window.__im; const lentes = im.filter((d) => d > 50); return { m: window.__m, n: im.length, part: Math.round(100 * lentes.length / im.length), lt: window.__lt.filter((x) => x[0] >= t0), lentesY: null }; }, t0);
  console.log(JSON.stringify(r));
  await ctx.close();
}
await b.close(); await srv.fermer();
