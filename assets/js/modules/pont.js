/* Pont entre les modules de la bibliothèque (qui attendent pret() de leur propre socle) et le socle de la maquette :
   OGL chargé à la demande depuis /assets/vendor, boucle qui s'arrête hors écran et onglet caché, pas de mode calme.
   Les modules reçoivent les mêmes noms que dans la bibliothèque ; rien n'est réécrit dans le module lui-même. */
let ogl = null;
function chargerOgl() {
  return (ogl ??= new Promise((ok, ko) => {
    const s = document.createElement('script');
    s.src = '/assets/vendor/ogl.min.js';
    s.onload = ok; s.onerror = () => ko(new Error('ogl introuvable'));
    document.head.appendChild(s);
  }));
}

/* boucle(el, fn) : fn(t, dt) à chaque image tant que el est à l'écran et l'onglet visible (signature des modules). */
function boucle(el, fn) {
  let visible = false, id = 0, avant = 0, fini = false;
  const tour = (t) => { if (!visible || fini || document.hidden) { id = 0; return; } const dt = avant ? Math.min(64, t - avant) : 16; avant = t; fn(t, dt); id = requestAnimationFrame(tour); };
  const relancer = () => { if (!id && visible && !document.hidden && !fini) { avant = 0; id = requestAnimationFrame(tour); } };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; relancer(); }, { rootMargin: '100px' });
  io.observe(el);
  document.addEventListener('visibilitychange', relancer);
  return { arreter() { fini = true; io.disconnect(); cancelAnimationFrame(id); document.removeEventListener('visibilitychange', relancer); } };
}

const socle = {
  gsap: window.gsap || null, ScrollTrigger: window.ScrollTrigger || null, OGL: null,
  get calme() { return false; },
  get souris() { return matchMedia('(hover: hover) and (pointer: fine)').matches; },
  get telephone() { return innerWidth < 700; },
  webgl() {
    if (/[?&]sanswebgl\b/.test(location.search)) return false;
    try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
  },
  rafraichir() { window.ScrollTrigger && window.ScrollTrigger.refresh(); },
  boucle,
};

export async function pret(besoins = []) {
  if (besoins.map((b) => b.toLowerCase()).includes('ogl')) { try { await chargerOgl(); } catch {} }
  if (window.OGL) socle.OGL = window.OGL;
  socle.gsap = window.gsap || null;
  socle.ScrollTrigger = window.ScrollTrigger || null;
  return socle;
}
