/* Effets propres à Pascale Dumont (direction « Les gouttes »). Le socle gère ouverture, voile, en-tête, menu,
   défilement, boucles et bibliothèque d'effets ; ici seulement ce qui vient de son métier et de son logo.
   Effets du plan (data-effet) : ondes, eau-refraction (module), quatre-principes, respiration-goutte, selecteur-besoins, etymologie, plus les mouvements d’ouverture
   des pages intérieures (bandeau-qui, ouverture-entreprise, goutte-prix). */
import { demarrer, boucle, versObjet, quand } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const ordinateur = () => window.matchMedia('(min-width: 901px)').matches;

/* Ondes : anneaux qui s'élargissent sous le portrait et derrière l'appel final, au rythme d'une respiration lente. */
function ondes() {
  $$('svg.ondes').forEach((svg) => {
    const el = $$('ellipse', svg);
    const n = el.length;
    boucle(svg, (dt, t) => {
      el.forEach((e, i) => {
        const p = ((t / 5.2) + i / n) % 1;
        const s = 0.3 + p * 1.35;
        const a = Math.min(1, p * 5) * (1 - p);
        e.style.transform = `scale(${s.toFixed(4)})`;
        e.style.opacity = (a * (svg.classList.contains('ondes--appel') ? 0.45 : 0.9)).toFixed(3);
      });
    });
  });
  /* Le portrait respire au même rythme (zoom lent dans la goutte) ; la petite goutte flotte. */
  const portrait = $('.portrait-goutte picture'), petite = $('.hero-petite-goutte');
  if (portrait) {
    portrait.closest('.media').dataset.effet = 'respiration';
    boucle(portrait, (dt, t) => {
      const r = Math.sin((t / 5.2) * Math.PI * 2);
      portrait.style.transform = `scale(${(1.035 + 0.035 * r).toFixed(4)})`;
      if (petite) petite.style.transform = `translateY(${(r * 10).toFixed(2)}px) rotate(${(r * 6).toFixed(2)}deg)`;
    });
  }
}

/* Eau de la citation : module « eau-qui-refracte » de la bibliothèque (réfraction WebGL, ronds au pointeur, gouttes
   spontanées), chargé seulement quand la section approche. Sans WebGL : distorsion figée ; sans JavaScript : image nette. */
function eau() {
  const section = $('.citation.eau');
  if (!section) return;
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    import("./modules/eau-qui-refracte.js?v=2").then((m) => m.init(section, { focus: [0.5, 0.62], ouverture: false, clarifie: false, gouttes: true, force: 1.15, reflet: '#ffffff', teinte: '#3E9D9D', teinteForce: 0.06 })).catch((err) => console.warn('[eau]', err));
  }, { rootMargin: '400px 0px' });
  io.observe(section);
}

/* Quatre principes : une goutte tombe dans le bassin quand son principe arrive, son onde reste et rejoint les autres. */
function quatrePrincipes() {
  const bassin = $('[data-effet="quatre-principes"]');
  if (!bassin || !gsap || !ST()) return;
  const points = $$('.bassin-point', bassin);
  const tls = points.map((p) => {
    const g = $('.bassin-goutte', p), o = $$('.onde', p);
    return gsap.timeline({ paused: true })
      .fromTo(g, { y: -170, opacity: 0, scaleY: 1.2 }, { y: 0, opacity: 1, scaleY: 1, duration: 0.55, ease: 'power2.in' })
      .to(g, { scaleY: 0.25, opacity: 0, duration: 0.25, ease: 'power1.out', transformOrigin: '50% 100%' })
      .fromTo(o, { scale: 0.1, opacity: 0.9 }, { scale: (i) => [1, 1.45, 1.9][i], opacity: (i) => [0.55, 0.35, 0.2][i], duration: 1.4, ease: 'power2.out', stagger: 0.12 }, '-=0.15');
  });
  /* Respiration lente des ondes déjà posées : le bassin vit tant qu'il est à l'écran. */
  boucle(bassin, (dt, t) => {
    points.forEach((p, i) => { if (tls[i].progress() === 1) p.style.opacity = (0.8 + 0.2 * Math.sin(t * 1.3 + i)).toFixed(3); });
  });
  const noms = $$('.bassin-nom', bassin);
  tls.forEach((tl, i) => { if (noms[i]) tl.fromTo(noms[i], { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 0.75); });
  if (ordinateur()) {
    $$('.principe').forEach((li) => {
      const i = +li.dataset.i;
      ST().create({ trigger: li, start: 'top 62%', onEnter: () => tls[i] && tls[i].play(), onLeaveBack: () => tls[i] && tls[i].reverse() });
    });
  } else {
    ST().create({ trigger: bassin, start: 'top 78%', once: true, onEnter: () => tls.forEach((tl, i) => gsap.delayedCall(i * 0.7, () => tl.play())) });
  }
}

/* Note en gouttes : les cinq gouttes tombent l'une après l'autre quand l'avis arrive. */
function noteGouttes() {
  const n = $('[data-effet="note-gouttes"]');
  if (!n || !gsap || !ST()) return;
  const g = $$('.goutte', n);
  gsap.set(g, { y: -40, opacity: 0 });
  ST().create({ trigger: n, start: 'top 85%', once: true, onEnter: () => gsap.to(g, { y: 0, opacity: 1, duration: 0.5, ease: 'bounce.out', stagger: 0.1 }) });
}

/* Étymologie (La sophrologie) : les trois racines grecques se rangent dans l'ordre de la phrase française
   (Logos, Phren, Sôs → science, esprit, harmonieux) au défilement. */
function etymologie() {
  const row = $('.racines');
  if (!row || !gsap || !ST()) return;
  const mots = $$('.racine', row);
  if (mots.length !== 3) return;
  const tl = gsap.timeline({ paused: true });
  /* Ordre final : Logos, Phren, Sôs, calé sur la position de départ du premier mot (mêmes écarts). */
  const construire = () => {
    gsap.set(mots, { x: 0 });
    const g = mots.map((m) => m.offsetLeft), l = mots.map((m) => m.offsetWidth);
    const ecart = g[1] - g[0] - l[0];
    const cible = [g[0] + l[2] + ecart + l[1] + ecart, g[0] + l[2] + ecart, g[0]];
    tl.clear();
    mots.forEach((m, k) => tl.to(m, { x: cible[k] - g[k], ease: 'power1.inOut' }, 0));
    tl.fromTo($$('.racine-sens', row), { opacity: 0.5 }, { opacity: 1, ease: 'none' }, 0);
  };
  construire();
  ST().create({ trigger: row.closest('section'), start: 'top top', end: '+=420', scrub: 0.6, animation: tl, invalidateOnRefresh: true, onRefreshInit: construire });
}

/* Ouvertures : les lignes du titre montent, le reste arrive en fondu (intro comme voile). */
function ouverture(tl, debut) {
  const lignes = $$('main .ouv-ligne');
  const autres = $$('main .ouv');
  const titres = $$('main .ouv-titre');
  if (titres.length) tl.set(titres, { opacity: 1 }, debut);
  if (lignes.length) tl.fromTo(lignes, { yPercent: 135, y: 0, opacity: 1 }, { yPercent: 0, y: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: 'power3.out' }, debut);
  if (autres.length) tl.fromTo(autres, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out' }, debut + 0.15);
  ouverturePage(tl, debut);
  return tl;
}
function etatOuverture() {
  if (!gsap) return;
  gsap.set($$('main .ouv-titre'), { opacity: 1 });
  gsap.set($$('main .ouv-ligne'), { yPercent: 0, y: 0, opacity: 1 });
  gsap.set($$('main .ouv'), { y: 0, opacity: 1 });
  etatPage();
}

/* Mouvement propre à l'ouverture de chaque page intérieure (continué au défilement). */
function ouverturePage(tl, debut) {
  const bandeau = $('[data-effet="bandeau-qui"]');
  if (bandeau) tl.fromTo(bandeau, { clipPath: 'inset(0 50% 0 50% round 24px)' }, { clipPath: 'inset(0 0% 0 0% round 24px)', duration: 1.1, ease: 'power3.inOut' }, debut);
  const salle = $('[data-effet="ouverture-entreprise"] img');
  if (salle) tl.fromTo(salle, { scale: 1.12 }, { scale: 1, duration: 1.6, ease: 'power2.out' }, debut - 0.2);
  const prix = $('[data-effet="goutte-prix"]');
  if (prix) {
    const g = $('.prix-goutte', prix), o = $$('.prix-onde ellipse', prix);
    tl.fromTo(g, { y: -120, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: 'power2.in' }, debut + 0.1)
      .fromTo(o, { scale: 0.2, opacity: 0.9 }, { scale: (i) => 1 + i * 0.5, opacity: (i) => 0.5 - i * 0.12, duration: 1.2, stagger: 0.1, ease: 'power2.out' }, debut + 0.62);
  }
  const ety = $('.racines');
  if (ety) tl.fromTo($$('.racine', ety), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out' }, debut);
}
function etatPage() {
  const bandeau = $('[data-effet="bandeau-qui"]');
  if (bandeau) gsap.set(bandeau, { clipPath: 'inset(0 0% 0 0% round 24px)' });
  const salle = $('[data-effet="ouverture-entreprise"] img');
  if (salle) gsap.set(salle, { scale: 1 });
  const prix = $('[data-effet="goutte-prix"]');
  if (prix) { gsap.set($('.prix-goutte', prix), { y: 0, opacity: 1 }); gsap.set($$('.prix-onde ellipse', prix), { scale: (i) => 1 + i * 0.5, opacity: (i) => 0.5 - i * 0.12 }); }
  const ety = $('.racines');
  if (ety) gsap.set($$('.racine', ety), { yPercent: 0, opacity: 1 });
}

/* Au défilement, les ouvertures continuent de bouger doucement. */
function suiteOuvertures() {
  if (!gsap || !ST()) return;
  const bandeau = $('[data-effet="bandeau-qui"] img');
  if (bandeau) gsap.fromTo(bandeau, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: bandeau.closest('section'), start: 'top top', end: 'bottom top', scrub: true } });
  const salle = $('[data-effet="ouverture-entreprise"]');
  if (salle) gsap.fromTo($('picture', salle), { yPercent: 0 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: salle.closest('section'), start: 'top top', end: 'bottom top', scrub: true } });
  const prix = $('[data-effet="goutte-prix"] .prix-onde');
  if (prix) gsap.fromTo(prix, { scale: 1 }, { scale: 1.35, ease: 'none', scrollTrigger: { trigger: prix.closest('section'), start: 'top top', end: 'bottom top', scrub: true } });
}


/* Devis en trois étapes (Entreprises) : une étape à la fois, hauteur animée, récapitulatif en direct. */
function devis() {
  const f = $('form[data-etapes]');
  if (!f) return;
  const etapes = $$('.etape', f), pastilles = $$('.devis-etapes li', f);
  const recap = { format: $('[data-recap-format]'), effectif: $('[data-recap-effectif]'), theme: $('[data-recap-theme]'), groupe: $('[data-recap-groupe]') };
  const unite = recap.effectif ? '\u00a0' + (recap.effectif.dataset.unite || '') : '';
  let i = 0;
  const montrer = (n, focus = true) => {
    const avant = f.offsetHeight;
    etapes.forEach((e, k) => { e.hidden = k !== n; });
    pastilles.forEach((p, k) => { p.classList.toggle('actif', k === n); p.classList.toggle('fait', k < n); });
    const apres = f.offsetHeight;
    if (gsap && avant !== apres) gsap.fromTo(f, { height: avant }, { height: apres, duration: 0.45, ease: 'power2.out', clearProps: 'height' });
    i = n;
    if (focus) { const l = $('legend', etapes[n]); if (l) { l.tabIndex = -1; l.focus({ preventScroll: true }); } }
  };
  const valide = () => {
    const e = etapes[i];
    if (i === 0 && !$('input[name="format"]:checked', f)) {
      let m = $('.erreur-etape', e);
      if (!m) { m = document.createElement('p'); m.className = 'erreur-etape'; m.setAttribute('role', 'alert'); m.textContent = f.dataset.erreurFormat || ''; $('.choix', e).after(m); }
      return false;
    }
    const m = $('.erreur-etape', e); if (m) m.remove();
    return true;
  };
  f.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-suivant]')) { if (valide()) montrer(Math.min(i + 1, etapes.length - 1)); }
    if (ev.target.closest('[data-precedent]')) montrer(Math.max(i - 1, 0));
  });
  const maj = () => {
    const fo = $('input[name="format"]:checked', f), ef = $('#d-effectif', f), th = $('#d-theme', f), out = $('[data-effectif-sortie]', f);
    if (fo && recap.format) recap.format.textContent = fo.value;
    if (ef) { if (out) out.textContent = ef.value; if (recap.effectif) recap.effectif.textContent = `${ef.value}${unite}`; if (recap.groupe) recap.groupe.hidden = +ef.value <= 15; }
    if (th && recap.theme && th.dataset.touche) recap.theme.textContent = th.value;
    if (fo) { const m = $('.erreur-etape', etapes[0]); if (m) m.remove(); }
  };
  f.addEventListener('input', (e) => { if (e.target.id === 'd-theme') e.target.dataset.touche = '1'; maj(); });
  f.addEventListener('change', (e) => { if (e.target.id === 'd-theme') e.target.dataset.touche = '1'; maj(); });
  /* À l'envoi, les erreurs des étapes cachées ramènent à leur étape. */
  f.addEventListener('submit', () => {
    setTimeout(() => { const inv = $('[aria-invalid="true"]', f); if (inv) { const k = etapes.indexOf(inv.closest('.etape')); if (k >= 0 && k !== i) { montrer(k, false); inv.focus(); } } }, 0);
  }, true);
  maj();
}

/* Plan : petites ondes autour du point du cabinet. */
function planOndes() {
  const plan = $('[data-effet="plan-ondes"]');
  if (!plan) return;
  const el = $$('.plan-onde', plan);
  boucle(plan, (dt, t) => {
    el.forEach((e, k) => {
      const p = ((t / 3.2) + k / el.length) % 1;
      e.style.transform = `scale(${(0.2 + p * 1.6).toFixed(3)})`;
      e.style.opacity = (Math.min(1, p * 5) * (1 - p) * 0.9).toFixed(3);
    });
  });
}

/* Sélecteur « Qu'est-ce qui vous amène ? » : un mot touché, une goutte tombe sur la réponse, son onde s'ouvre. */
function selecteur() {
  const zone = $('#reponses');
  if (!zone || !gsap) return;
  const puces = $$('.puce'), reponses = $$('.reponse', zone);
  const forme = $('.reponse-goutte-forme', zone), ondes = $$('.reponse-ondes ellipse', zone);
  let chute = null;
  const tomber = () => {
    if (chute) chute.kill();
    chute = gsap.timeline()
      .fromTo(forme, { y: -60, opacity: 0, scaleY: 1.15 }, { y: 0, opacity: 1, scaleY: 1, duration: 0.45, ease: 'power2.in', transformOrigin: '50% 100%' })
      .fromTo(ondes, { scale: 0.2, opacity: 0.9 }, { scale: (i) => 1.6 + i * 0.7, opacity: 0, duration: 1.1, ease: 'power2.out', stagger: 0.12 }, 0.4);
  };
  puces.forEach((b) => b.addEventListener('click', () => {
    const id = b.dataset.domaine;
    puces.forEach((p) => p.setAttribute('aria-pressed', String(p === b)));
    reponses.forEach((r) => r.classList.toggle('actif', r.dataset.reponse === id));
    const r = reponses.find((x) => x.dataset.reponse === id);
    if (r) gsap.fromTo(r, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out', delay: 0.25 });
    tomber();
  }));
  /* Au repos, la goutte flotte au-dessus de la réponse : on voit qu'il se passe quelque chose ici. */
  boucle(zone, (dt, t) => { if (!chute || !chute.isActive()) forme.style.transform = `translateY(${(Math.sin(t * 1.4) * 4).toFixed(2)}px)`; });
}

/* « Une minute avec la goutte » : 5 respirations (inspirer 4 s, souffler 6 s) ; au repos, l'eau ondule doucement. */
function respirer() {
  $$('.respiration').forEach((sec) => {
    const bouton = $('[data-respirer]', sec), liquide = $('.respiration-liquide', sec);
    const vagues = $$('.respiration-vague', sec), consigne = $('[data-respiration-consigne]', sec);
    const compte = $('[data-respiration-compte]', sec), fin = $('[data-respiration-fin]', sec);
    if (!bouton || !liquide || !gsap) return;
    const BAS = 652, HAUT = 486, REPOS = 618;
    const etat = { n: REPOS, actif: false };
    const poser = () => liquide.setAttribute('transform', `translate(0 ${etat.n.toFixed(2)})`);
    let tl = null;
    const arreter = (fini) => {
      if (tl) tl.kill(); tl = null; etat.actif = false;
      bouton.setAttribute('aria-pressed', 'false'); bouton.textContent = bouton.dataset.commencer;
      consigne.textContent = consigne.dataset.pret; compte.textContent = '';
      gsap.to(etat, { n: REPOS, duration: 1.2, ease: 'sine.inOut', onUpdate: poser });
      if (fini && fin) { fin.hidden = false; gsap.fromTo(fin, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }); }
    };
    bouton.addEventListener('click', () => {
      if (etat.actif) { arreter(false); return; }
      etat.actif = true; if (fin) fin.hidden = true;
      bouton.setAttribute('aria-pressed', 'true'); bouton.textContent = bouton.dataset.arreter;
      tl = gsap.timeline({ onComplete: () => arreter(true) });
      for (let k = 1; k <= 5; k++) {
        tl.call(() => { consigne.textContent = consigne.dataset.inspirez; compte.textContent = compte.dataset.modele.replace('{n}', k); })
          .to(etat, { n: HAUT, duration: 4, ease: 'sine.inOut', onUpdate: poser })
          .call(() => { consigne.textContent = consigne.dataset.soufflez; })
          .to(etat, { n: BAS, duration: 6, ease: 'sine.inOut', onUpdate: poser });
      }
    });
    /* Vagues qui glissent (toujours), petite respiration du niveau au repos. */
    boucle(sec, (dt, t) => {
      vagues.forEach((v, i) => { v.style.transform = `translateX(${(((t * (i ? 18 : 26)) % 140)).toFixed(2)}px)`; });
      if (!etat.actif && !gsap.isTweening(etat)) { etat.n = REPOS + Math.sin(t * 1.2) * 7; poser(); }
    });
  });
}

/* Retour physique à l'envoi (formulaires simulés) : une goutte tombe dans le bouton, son onde confirme. */
function retourEnvoi() {
  $$('[data-formulaire]').forEach((f) => f.addEventListener('submit', () => {
    setTimeout(() => {
      const msg = $('[data-message-envoi]', f), b = $('[type="submit"]', f);
      if (!msg || msg.hidden || !b || b.querySelector('.envoi-goutte')) return;
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      g.setAttribute('viewBox', '17 461 140 214'); g.setAttribute('class', 'envoi-goutte'); g.setAttribute('aria-hidden', 'true');
      g.innerHTML = `<path fill="#C61C63" d="${$('.appel-goutte path, .goutte path')?.getAttribute('d') || ''}"/>`;
      b.appendChild(g);
      if (gsap) gsap.fromTo(g, { y: -40, opacity: 0 }, { y: 30, opacity: 1, duration: 0.5, ease: 'power2.in', onComplete: () => { g.remove(); b.classList.add('envoi-ok'); } });
      else b.classList.add('envoi-ok');
    }, 0);
  }));
}

/* Intro : les cinq gouttes du logo tombent, une onde s'ouvre, le nom apparaît, puis le logo rejoint l'objet de la page. */
function intro() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  const ordre = ['lin', 'sable', 'sarcelle', 'taupe', 'magenta'].map((n) => $(`.ouverture-logo .g-${n}`)).filter(Boolean);
  tl.fromTo(ordre, { y: -900, opacity: 1 }, { y: 0, opacity: 1, duration: 0.38, ease: 'power2.in', stagger: 0.08 }, 0.05);
  const anneaux = $$('.ouverture-ondes ellipse');
  tl.fromTo(anneaux, { scale: 0.3, opacity: 0.9 }, { scale: (i) => 1.6 + i * 0.9, opacity: 0, duration: 1.0, ease: 'power2.out', stagger: 0.1 }, 0.42);
  tl.fromTo('.ouverture-nom, .ouverture-ligne', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.06 }, 0.3)
    .to('.ouverture-nom, .ouverture-ligne', { opacity: 0, duration: 0.2 }, 0.95);
  versObjet(tl, { a: 1.0, duree: 0.45, ouverture: 0.7 });
  ouverture(tl, 1.3);
  return tl;
}

demarrer({
  preparer() {
    ondes();
    eau();
    quatrePrincipes();
    noteGouttes();
    etymologie();
    suiteOuvertures();
    devis();
    planOndes();
    selecteur();
    respirer();
    retourEnvoi();
  },
  jouer() {
    if (!gsap) return null;
    return intro();
  },
  etatFinal() {
    etatOuverture();
  },
  arrivee() {
    if (!gsap) return;
    ouverture(gsap.timeline(), 0.12);
  },
});
