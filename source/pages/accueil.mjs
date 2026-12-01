/* Accueil — direction « Les gouttes ».
   Ouverture scindée (portrait dans une goutte, ondes), besoins, façons de commencer, citation sur l'eau (surface),
   quatre principes (une goutte et son onde par principe), Pascale, cabinet, tarifs et avis, appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { goutte, TRACES } from '../gabarits/gouttes.mjs';
import { appel, rdv } from '../gabarits/blocs.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'portrait-pascale-1200.webp' };

const COUL = ['magenta', 'sarcelle', 'sable', 'taupe', 'lin'];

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
      <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a>
    </p>
    <p class="hero-info ouv" data-info-cle data-anime="gsap">${goutte('sarcelle')}<span>${c.t('accueil.hero.info')}</span></p>
  </div>
  <div class="hero-visuel">
    <svg class="ondes ondes--hero" viewBox="0 0 600 160" aria-hidden="true" data-effet="ondes" data-superpose>${brut([0, 1, 2, 3].map(() => '<ellipse cx="300" cy="80" rx="150" ry="34"/>').join(''))}</svg>
    ${c.media({ nom: 'portrait-pascale', alt: c.s('accueil.hero.alt'), cadrage: '50% 30%', priorite: true, classe: 'portrait-goutte', sizes: '(max-width: 760px) 62vw, 34vw', attrs: 'data-iris-centre' })}
    ${goutte('magenta', 'goutte hero-petite-goutte')}
  </div>
</section>

<section class="besoins" id="besoins">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre">${c.t('accueil.besoins.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('accueil.besoins.titre')}</h2>
    </div>
    <ul class="besoins-liste" data-anime="cascade">${c.donnees.domaines.map((d, i) => html`<li>
      ${c.lien('la-sophrologie', { ancre: 'domaines', classe: 'besoin', texte: html`${goutte(COUL[i % 4])}<span class="besoin-nom">${d.nom}</span><span class="besoin-texte">${d.texte}</span>` })}
    </li>`)}</ul>
    <p class="besoins-pied"><span>${c.t('accueil.besoins.texte')}</span> ${c.lien('la-sophrologie', { ancre: 'domaines', classe: 'lien-fleche', texte: c.t('accueil.besoins.lien') })}</p>
    <p class="note-medicale">${c.t('commun.medical')}</p>
  </div>
</section>

<section class="facons" id="commencer">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre">${c.t('accueil.facons.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('accueil.facons.titre')}</h2>
    </div>
    <ul class="facons-grille" data-anime="cascade">
      <li class="facon" data-survol="incline">${goutte('magenta')}<h3>${c.t('accueil.facons.appelTitre')}</h3><p>${c.t('accueil.facons.appelTexte')}</p><a class="lien-fleche" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></li>
      <li class="facon" data-survol="incline">${goutte('sable')}<h3>${c.t('accueil.facons.cabinetTitre')}</h3><p>${c.t('accueil.facons.cabinetTexte')}</p>${c.lien('accueil', { ancre: 'cabinet', classe: 'lien-fleche', texte: c.t('accueil.facons.cabinetLien') })}</li>
      <li class="facon" data-survol="incline">${goutte('sarcelle')}<h3>${c.t('accueil.facons.distanceTitre')}</h3><p>${c.t('accueil.facons.distanceTexte')}</p>${rdv(c, { classe: 'lien-fleche', texte: c.s('accueil.facons.distanceLien') })}</li>
      <li class="facon" data-survol="incline">${goutte('taupe')}<h3>${c.t('accueil.facons.entrepriseTitre')}</h3><p>${c.t('accueil.facons.entrepriseTexte')}</p>${c.lien('entreprises', { classe: 'lien-fleche', texte: c.t('accueil.facons.entrepriseLien') })}</li>
    </ul>
  </div>
</section>

<section class="citation" id="citation">
  ${c.media({ nom: 'grok/eau-goutte', alt: 'Une goutte touche une eau calme et dessine des ondes', classe: 'citation-fond', cadrage: '50% 60%', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <canvas class="surface" data-effet="surface" data-souris aria-hidden="true"></canvas>
  <figure class="citation-texte conteneur">
    <blockquote><p data-anime="mots">«&nbsp;${c.t('accueil.citation.texte')}&nbsp;»</p></blockquote>
    <figcaption>${c.t('accueil.citation.auteur')}</figcaption>
    <p class="surface-consigne" aria-hidden="true"><span class="consigne-souris">${c.t('accueil.citation.consigne')}</span><span class="consigne-tactile">${c.t('accueil.citation.consigneTactile')}</span></p>
  </figure>
</section>

<section class="principes" id="approche">
  <div class="conteneur principes-grille">
    <div class="principes-tete">
      <p class="surtitre">${c.t('accueil.principes.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('accueil.principes.titre')}</h2>
      <p data-anime>${c.t('accueil.principes.texte')}</p>
      <div class="bassin" data-effet="quatre-principes" data-visuel aria-hidden="true">
        <svg viewBox="0 0 400 300">
          <defs><radialGradient id="bassin-degrade" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#F7F2EB"/><stop offset=".7" stop-color="#E6DACB"/><stop offset="1" stop-color="#D9CBB8"/></radialGradient></defs><ellipse class="bassin-eau" cx="200" cy="200" rx="190" ry="70"/>
          ${brut(c.donnees.principes.map((p, i) => {
            const x = [110, 170, 240, 300][i], y = [205, 225, 185, 210][i];
            return `<g class="bassin-point" data-i="${i}" transform="translate(${x} ${y})"><ellipse class="onde o1" rx="60" ry="15"/><ellipse class="onde o2" rx="60" ry="15"/><ellipse class="onde o3" rx="60" ry="15"/><g class="bassin-goutte g-${p.couleur}"><svg x="-15" y="-46" width="30" height="46" viewBox="17 461 140 214"><path d="${TRACES.magenta}"/></svg></g></g>`;
          }).join(''))}
        </svg>
      </div>
    </div>
    <ol class="principes-liste">${c.donnees.principes.map((p, i) => html`<li class="principe" data-i="${i}" data-anime>
      <span class="principe-goutte">${goutte(p.couleur)}</span>
      <span class="principe-n">${p.n}</span>
      <h3>${p.titre}</h3>
      <p>${p.texte}</p>
    </li>`)}</ol>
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

<section class="cabinet" id="cabinet">
  <div class="cabinet-scene">
    ${c.media({ nom: 'grok/lin-lumiere', alt: c.s('accueil.cabinet.altLin'), classe: 'cabinet-fond', cadrage: '35% 50%', sizes: '(max-width: 760px) 100vw, 70vw', attrs: 'data-fx="zoom"' })}
    ${c.media({ nom: 'cabinet', alt: c.s('accueil.cabinet.alt'), classe: 'cabinet-photo', cadrage: '62% 55%', sizes: '(max-width: 760px) 70vw, 26vw', attrs: 'data-anime="rideau" data-superpose' })}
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
      <ul class="conditions-courtes" data-anime="cascade">
        <li>${c.t('accueil.tarifs.annulation')}</li>
        <li>${c.t('accueil.tarifs.paiement')}</li>
        <li>${c.t('accueil.tarifs.mutuelles')}</li>
      </ul>
      <p>${c.lien('tarifs-rendez-vous', { classe: 'lien-fleche', texte: c.t('accueil.tarifs.lien') })}</p>
    </div>
    <aside class="avis" aria-label="Avis">
      <div class="avis-note" data-effet="note-gouttes"><span class="avis-gouttes" aria-hidden="true">${['magenta', 'sable', 'sarcelle', 'taupe', '#B89F83'].map((k) => goutte(k))}</span><strong>${c.t('accueil.avis.note')}</strong></div>
      <p class="avis-detail">${c.t('accueil.avis.detail')}</p>
      <blockquote><p data-anime="mots">«&nbsp;${c.t('accueil.avis.citation')}&nbsp;»</p></blockquote>
      <p class="avis-auteur">${c.t('accueil.avis.auteur')}</p>
      <p><a class="lien-fleche" href="${c.site.contact.resalib}" target="_blank" rel="noopener" aria-label="${c.s('accueil.avis.lien')} ${c.s('commun.nouvelOnglet')}">${c.t('accueil.avis.lien')}</a></p>
    </aside>
  </div>
</section>

${appel(c, { titre: c.tb('accueil.appel.titre'), texte: c.t('accueil.appel.texte') })}
`;
