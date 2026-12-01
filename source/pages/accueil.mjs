/* Accueil v2 — direction « Les gouttes ».
   Ouverture (portrait en goutte, preuve et appel offert), sélecteur « Qu'est-ce qui vous amène ? », Pascale,
   quatre principes en scène sur fond taupe, « Une minute avec la goutte », citation sur une eau qui réfracte (WebGL),
   cabinet en photo réelle, tarifs avec avis et façons de commencer, appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { goutte, TRACES } from '../gabarits/gouttes.mjs';
import { appel, rdv, respiration } from '../gabarits/blocs.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'portrait-pascale-1200.webp' };

const NOTE = ['magenta', 'sable', 'sarcelle', 'taupe', '#B89F83'];
/* Bassin des principes, sur fond taupe : points, et nom de chaque principe près de son onde. */
const POINTS = [
  { x: 92, y: 196, lx: 92, ly: 146 },
  { x: 168, y: 232, lx: 168, ly: 278 },
  { x: 246, y: 178, lx: 246, ly: 128 },
  { x: 318, y: 218, lx: 318, ly: 264 },
];

export default (c) => html`
<section class="hero ecran" id="debut">
  <div class="hero-texte">
    <p class="surtitre hero-sur ouv" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="hero-titre ouv-titre" data-anime="gsap">
      <span class="ligne-masque"><span class="hero-ligne ouv-ligne">${c.t('accueil.hero.titre1')}</span></span>
      <span class="ligne-masque"><span class="hero-ligne ouv-ligne">${c.t('accueil.hero.titre2')}</span></span>
      <span class="ligne-masque"><em class="hero-ligne ouv-ligne">${c.t('accueil.hero.titre3')}</em></span>
    </h1>
    <p class="hero-intro masque-ecran-tres-bas ouv" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <p class="hero-actions ouv" data-anime="gsap">
      ${rdv(c, { attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="bouton bouton--contour hero-appel" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appelOffert')}</a>
    </p>
    <p class="hero-preuve ouv" data-anime="gsap">
      <a class="hero-note" href="${c.site.contact.resalib}" target="_blank" rel="noopener" aria-label="${c.s('commun.noteAvisLabel')}"><span class="avis-gouttes" aria-hidden="true">${NOTE.map((k) => goutte(k))}</span><span>${c.t('commun.noteAvis')}</span></a>
      <span class="hero-extrait masque-ecran-bas">«&nbsp;${c.t('accueil.hero.extrait')}&nbsp;» <small>${c.t('accueil.hero.extraitAuteur')}</small></span>
    </p>
    <p class="hero-info ouv" data-info-cle data-anime="gsap">${c.t('accueil.hero.info')}</p>
  </div>
  <div class="hero-visuel">
    <svg class="ondes ondes--hero" viewBox="0 0 600 160" aria-hidden="true" data-effet="ondes" data-superpose>${brut([0, 1, 2, 3].map(() => '<ellipse cx="300" cy="80" rx="150" ry="34"/>').join(''))}</svg>
    ${c.media({ nom: 'portrait-pascale', alt: c.s('accueil.hero.alt'), cadrage: '50% 30%', priorite: true, classe: 'portrait-goutte', sizes: '(max-width: 760px) 62vw, 34vw', attrs: 'data-iris-centre' })}
    ${goutte('magenta', 'goutte hero-petite-goutte')}
  </div>
</section>

<section class="selecteur" id="besoins">
  <div class="conteneur selecteur-grille">
    <div class="selecteur-gauche">
      <p class="surtitre">${c.t('accueil.selecteur.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.selecteur.titre')}</h2>
      <p class="selecteur-consigne">${c.t('accueil.selecteur.consigne')}</p>
      <ul class="puces" data-anime="cascade" aria-label="${c.s('accueil.selecteur.aide')}">${c.donnees.domaines.map((d) => html`<li><button type="button" class="puce" data-domaine="${d.id}" aria-pressed="false" aria-controls="reponses">${d.nom}</button></li>`)}</ul>
      <p class="note-medicale">${c.t('commun.medical')}</p>
    </div>
    <div class="reponses" id="reponses" aria-live="polite" data-grille="retour">
      <svg class="reponse-goutte" viewBox="0 0 120 150" aria-hidden="true" data-effet="selecteur-besoins" data-superpose><g class="reponse-goutte-forme"><svg x="38" y="10" width="44" height="67" viewBox="17 461 140 214"><path fill="#C61C63" d="${TRACES.magenta}"/></svg></g><g class="reponse-ondes" fill="none" stroke="#3E9D9D" stroke-width="1.5"><ellipse cx="60" cy="118" rx="40" ry="9"/><ellipse cx="60" cy="118" rx="40" ry="9"/></g></svg>
      <div class="reponse reponse--vide actif" data-reponse="vide"><p>${c.t('accueil.selecteur.vide')}</p></div>
      ${c.donnees.domaines.map((d) => html`<article class="reponse" data-reponse="${d.id}">
        <h3>${d.nom}</h3>
        <p>${d.texte}</p>
        <p class="reponse-seances">${c.t('accueil.selecteur.seances')}</p>
        <p class="reponse-actions">${rdv(c)} ${c.lien('la-sophrologie', { ancre: `domaine-${d.id}`, classe: 'lien-fleche', texte: c.t('accueil.selecteur.plus') })}</p>
      </article>`)}
    </div>
  </div>
</section>

<section class="pascale" id="pascale">
  <div class="conteneur pascale-grille">
    ${c.media({ nom: 'bois-flotte', alt: c.s('accueil.pascale.altBois'), classe: 'pascale-media', cadrage: '42% 50%', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="parallaxe"' })}
    <div class="pascale-texte">
      <p class="surtitre">${c.t('accueil.pascale.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('accueil.pascale.titre')}</h2>
      <p data-anime>${c.t('accueil.pascale.texte')}</p>
      <p data-anime>${c.t('accueil.pascale.texte2')}</p>
      <ul class="labels" data-anime="cascade">
        <li><img src="/assets/images/labels/rncp.webp" alt="" width="96" height="75" loading="lazy"><span>${c.t('accueil.pascale.rncp')}</span></li>
        <li><img src="/assets/images/labels/css.webp" alt="" width="96" height="47" loading="lazy"><span>${c.t('accueil.pascale.css')}</span></li>
      </ul>
      <p>${c.lien('qui-suis-je', { classe: 'bouton bouton--contour', texte: c.t('accueil.pascale.lien') })}</p>
    </div>
  </div>
</section>

<section class="principes" id="approche">
  <div class="conteneur principes-grille">
    <div class="principes-tete">
      <p class="surtitre">${c.t('accueil.principes.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('accueil.principes.titre')}</h2>
      <p data-anime>${c.t('accueil.principes.texte')}</p>
      <div class="bassin" data-effet="quatre-principes" data-visuel aria-hidden="true">
        <svg viewBox="0 0 400 300">
          <defs><radialGradient id="bassin-degrade" cx="50%" cy="42%" r="62%"><stop offset="0" stop-color="#57504A"/><stop offset=".72" stop-color="#433D38"/><stop offset="1" stop-color="#2F2B27"/></radialGradient></defs>
          <ellipse class="bassin-eau" cx="200" cy="205" rx="192" ry="78"/>
          ${brut(c.donnees.principes.map((p, i) => {
            const P = POINTS[i];
            return `<g class="bassin-point" data-i="${i}" transform="translate(${P.x} ${P.y})"><ellipse class="onde o1" rx="54" ry="14"/><ellipse class="onde o2" rx="54" ry="14"/><ellipse class="onde o3" rx="54" ry="14"/><g class="bassin-goutte g-${p.couleur}"><svg x="-15" y="-46" width="30" height="46" viewBox="17 461 140 214"><path d="${TRACES.magenta}"/></svg></g></g><text class="bassin-nom" data-i="${i}" x="${P.lx}" y="${P.ly}" text-anchor="middle">${p.titre}</text>`;
          }).join(''))}
        </svg>
      </div>
    </div>
    <ol class="principes-liste">${c.donnees.principes.map((p, i) => html`<li class="principe" data-i="${i}" data-anime>
      <span class="principe-n">${p.n}</span>
      <h3>${p.titre}</h3>
      <p>${p.texte}</p>
    </li>`)}</ol>
  </div>
</section>

${respiration(c, { variante: 'courte' })}

<section class="citation eau" id="citation" data-grille="manipuler">
  <div class="eau__fond">${c.media({ nom: 'grok/eau-goutte', alt: c.s('accueil.citation.alt'), classe: 'citation-fond', cadrage: '50% 60%', sizes: '100vw' })}</div>
  <canvas class="eau__canvas" aria-hidden="true" data-effet="eau-refraction"></canvas>
  <div class="eau__voile" aria-hidden="true"></div>
  <figure class="citation-texte conteneur">
    <blockquote><p data-anime="mots">«&nbsp;${c.t('accueil.citation.texte')}&nbsp;»</p></blockquote>
    <figcaption>${c.t('accueil.citation.auteur')}</figcaption>
    <p class="eau__indice" aria-hidden="true"><span class="eau__indice-souris">${c.t('accueil.citation.consigne')}</span><span class="eau__indice-doigt">${c.t('accueil.citation.consigneTactile')}</span></p>
  </figure>
</section>

<section class="cabinet" id="cabinet">
  <div class="cabinet-scene">
    ${c.media({ nom: 'cabinet', alt: c.s('accueil.cabinet.alt'), classe: 'cabinet-fond', cadrage: '58% 55%', sizes: '(max-width: 900px) 72vw, 31vw' })}
    ${c.media({ nom: 'grok/lin-lumiere', alt: c.s('accueil.cabinet.altLin'), classe: 'cabinet-photo', cadrage: '30% 50%', sizes: '(max-width: 760px) 50vw, 20vw', attrs: 'data-anime="rideau" data-superpose' })}
  </div>
  <div class="cabinet-texte conteneur">
    <p class="surtitre">${c.t('accueil.cabinet.surtitre')}</p>
    <h2 data-anime="lignes">${c.tb('accueil.cabinet.titre')}</h2>
    <p data-anime>${c.t('accueil.cabinet.texte')}</p>
    <address data-anime>${c.site.contact.adresse}</address>
    <p class="note" data-anime>${c.t('accueil.cabinet.note')}</p>
    <p><a class="lien-fleche" href="${c.site.contact.itineraire}" target="_blank" rel="noopener" aria-label="${c.s('commun.itineraire')} ${c.s('commun.nouvelOnglet')}">${c.t('commun.itineraire')}</a></p>
  </div>
</section>

<section class="tarifs-accueil" id="tarifs">
  <div class="conteneur tarifs-grille">
    <div>
      <p class="surtitre">${c.t('accueil.tarifs.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('accueil.tarifs.titre')}</h2>
      <ul class="tarifs-liste" data-anime="cascade">${c.donnees.tarifs.map((t) => html`<li><span class="tarif-nom">${t.nom}<small>${t.note}</small></span><span class="tarif-duree">${t.duree}</span><strong class="tarif-prix" data-prix>${t.prix}</strong></li>`)}</ul>
      <ul class="conditions-courtes">
        <li>${c.t('accueil.tarifs.annulation')}</li>
        <li>${c.t('accueil.tarifs.paiement')}</li>
        <li>${c.t('accueil.tarifs.mutuelles')}</li>
      </ul>
      <p>${c.lien('tarifs-rendez-vous', { classe: 'lien-fleche', texte: c.t('accueil.tarifs.lien') })}</p>
    </div>
    <aside class="avis" aria-label="Avis">
      <div class="avis-note" data-effet="note-gouttes"><span class="avis-gouttes" aria-hidden="true">${NOTE.map((k) => goutte(k))}</span><strong>${c.t('accueil.avis.note')}</strong></div>
      <p class="avis-detail">${c.t('accueil.avis.detail')}</p>
      <blockquote><p data-anime="mots">«&nbsp;${c.t('accueil.avis.citation')}&nbsp;»</p></blockquote>
      <p class="avis-auteur">${c.t('accueil.avis.auteur')}</p>
      <p><a class="lien-fleche lien-resalib" href="${c.site.contact.resalib}" target="_blank" rel="noopener" aria-label="${c.s('accueil.avis.lien')} ${c.s('commun.nouvelOnglet')}">${c.t('accueil.avis.lien')}</a></p>
    </aside>
  </div>
  <div class="conteneur commencer">
    <p class="commencer-titre">${c.t('accueil.tarifs.commencer')}</p>
    <ol class="commencer-liste" data-anime="cascade">
      <li><span class="commencer-n">1</span><strong>${c.t('accueil.tarifs.f1t')}</strong><a class="lien-fleche" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></li>
      <li><span class="commencer-n">2</span><strong>${c.t('accueil.tarifs.f2t')}</strong><a class="lien-fleche" href="${c.site.contact.itineraire}" target="_blank" rel="noopener" aria-label="${c.s('commun.itineraire')} ${c.s('commun.nouvelOnglet')}">${c.t('commun.itineraire')}</a></li>
      <li><span class="commencer-n">3</span><strong>${c.t('accueil.tarifs.f3t')}</strong>${rdv(c, { classe: 'lien-fleche', texte: c.s('accueil.facons.distanceLien') })}</li>
      <li><span class="commencer-n">4</span><strong>${c.t('accueil.tarifs.f4t')}</strong>${c.lien('entreprises', { ancre: 'devis', classe: 'lien-fleche', texte: c.t('accueil.tarifs.f4') })}</li>
    </ol>
  </div>
</section>

${appel(c, { titre: c.tb('accueil.appel.titre'), texte: c.t('accueil.appel.texte') })}
`;
