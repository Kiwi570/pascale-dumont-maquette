/* Qui suis-je : grand titre puis bandeau (rideau de lin), portrait en médaillon ; parcours en frise ; approche avec la phrase
   de Pascale en très grand ; formation et déontologie ; appel final « Faisons connaissance ». */
import { html } from '../../outils/gabarit.mjs';
import { goutte } from '../gabarits/gouttes.mjs';
import { appel, rdv } from '../gabarits/blocs.mjs';

export const page = { cle: 'qui-suis-je', fichier: 'qui-suis-je', imagePartage: 'grok/rideau-lin-1280.webp' };

export default (c) => html`
<section class="ouv-qui" id="debut">
  <div class="conteneur ouv-qui-tete">
    <p class="surtitre ouv" data-anime="gsap">${c.t('qui.ouverture.surtitre')}</p>
    <h1 class="titre-geant ouv-titre" data-anime="gsap"><span class="ligne-masque"><span class="ouv-ligne">${c.tb('qui.ouverture.titre')}</span></span></h1>
    <div class="ouv-qui-pied">
      <p class="ouv-qui-texte ouv" data-anime="gsap">${c.t('qui.ouverture.texte')}</p>
      <p class="ouv-actions ouv" data-anime="gsap">${rdv(c, { attrs: 'data-action-principale' })}</p>
      <p class="info-cle ouv" data-info-cle data-anime="gsap"><span>${c.t('qui.ouverture.info')}</span></p>
    </div>
  </div>
  <div class="ouv-qui-bandeau conteneur-large">
    ${c.media({ nom: 'grok/rideau-lin', alt: c.s('qui.ouverture.altBandeau'), priorite: true, classe: 'bandeau', cadrage: '60% 55%', sizes: '(max-width: 760px) 100vw, 92vw', attrs: 'data-effet="bandeau-qui"' })}
    ${c.media({ nom: 'portrait-pascale', alt: c.s('qui.ouverture.alt'), classe: 'medaillon', cadrage: '50% 30%', sizes: '(max-width: 760px) 40vw, 18vw', attrs: 'data-iris-centre data-superpose' })}
  </div>
</section>

<section class="bloc parcours" id="parcours">
  <div class="conteneur parcours-grille">
    <div class="tete-section">
      <p class="surtitre">${c.t('qui.parcours.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('qui.parcours.titre')}</h2>
    </div>
    <div class="frise">
      <svg class="frise-trait" viewBox="0 0 4 400" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M2 0 V400" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>
      <ol data-anime="cascade">
        ${[1, 2, 3, 4].map((i) => html`<li><span class="frise-point" aria-hidden="true"></span><h3>${c.t(`qui.parcours.e${i}t`)}</h3><p>${c.t(`qui.parcours.e${i}`)}</p></li>`)}
      </ol>
    </div>
  </div>
</section>

<section class="bloc approche" id="approche">
  <div class="conteneur">
    <p class="surtitre">${c.t('qui.approche.surtitre')}</p>
    <figure class="grande-citation">
      <blockquote><p data-anime="mots">«&nbsp;${c.t('qui.approche.citation')}&nbsp;»</p></blockquote>
      <figcaption>${c.t('qui.approche.auteur')}</figcaption>
    </figure>
    <div class="approche-suite">
      <h2 data-anime="lignes">${c.tb('qui.approche.titre')}</h2>
      <p data-anime>${c.t('qui.approche.texte')}</p>
    </div>
    <ul class="valeurs" data-anime="cascade">
      ${[1, 2, 3].map((i) => html`<li><span>${c.t(`qui.approche.v${i}`)}</span></li>`)}
    </ul>
    <p>${c.lien('accueil', { ancre: 'approche', classe: 'lien-fleche', texte: c.t('qui.approche.lien') })}</p>
  </div>
</section>

<section class="bloc formation" id="formation">
  <div class="conteneur formation-grille">
    <div>
      <p class="surtitre">${c.t('qui.formation.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('qui.formation.titre')}</h2>
      <article class="carte-diplome" data-anime>
        <img src="/assets/images/labels/rncp.webp" alt="${c.s('qui.formation.altRncp')}" width="96" height="75" loading="lazy">
        <div><h3>${c.t('qui.formation.diplome')}</h3><p>${c.t('qui.formation.diplomeTexte')}</p></div>
      </article>
      <article class="carte-diplome" data-anime>
        <img src="/assets/images/labels/css.webp" alt="${c.s('qui.formation.altCss')}" width="96" height="47" loading="lazy">
        <div><h3>${c.tb('qui.deontologie.titre')}</h3><p>${c.t('qui.deontologie.texte')}</p>
        <p><a class="lien-fleche" href="${c.site.contact.deontologie}" target="_blank" rel="noopener" aria-label="${c.s('commun.deontologie')} ${c.s('commun.nouvelOnglet')}">${c.t('commun.deontologie')}</a></p></div>
      </article>
    </div>
    <div class="specialisations">
      <h3>${c.t('qui.formation.specialisations')}</h3>
      <p class="petit">${c.t('qui.formation.ecole')}</p>
      <ul data-anime="cascade">
        <li><span>${c.t('qui.formation.s1')}</span></li>
        <li><span>${c.t('qui.formation.s2')}</span></li>
        <li><span>${c.t('qui.formation.s3')}</span></li>
      </ul>
    </div>
  </div>
</section>

${appel(c, { titre: c.tb('qui.appel.titre'), texte: c.t('qui.appel.texte') })}
`;
