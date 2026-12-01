/* La sophrologie : ouverture typographique sur l'eau (les trois racines grecques se rangent dans l'ordre de la phrase
   française au défilement) ; trois outils ; publics ; domaines ; questions ; appel final. */
import { html } from '../../outils/gabarit.mjs';
import { goutte } from '../gabarits/gouttes.mjs';
import { appel, rdv, respiration } from '../gabarits/blocs.mjs';

export const page = { cle: 'la-sophrologie', fichier: 'la-sophrologie', imagePartage: 'grok/technique-visualisation-800.webp' };

const tarif = (c, id) => c.donnees.tarifs.find((t) => t.id === id);

export default (c) => html`
<section class="ouv-sophro" id="debut">
  ${c.media({ nom: 'grok/eau-goutte', alt: c.s('sophro.ouverture.alt'), priorite: true, classe: 'ouv-sophro-fond', cadrage: '50% 80%', cadrageMobile: '50% 85%', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
  <div class="conteneur ouv-sophro-contenu">
    <p class="surtitre ouv" data-anime="gsap">${c.t('sophro.ouverture.surtitre')}</p>
    <p class="racines" data-typo-ignorer data-iris-centre data-grille="typo">
      <span class="racine" data-anime="gsap" data-effet="etymologie"><span class="racine-mot" lang="el-Latn">${c.t('sophro.ouverture.r1')}</span><span class="racine-sens">${c.t('sophro.ouverture.r1s')}</span></span>
      <span class="racine" data-anime="gsap" data-effet="etymologie"><span class="racine-mot" lang="el-Latn">${c.t('sophro.ouverture.r2')}</span><span class="racine-sens">${c.t('sophro.ouverture.r2s')}</span></span>
      <span class="racine" data-anime="gsap" data-effet="etymologie"><span class="racine-mot" lang="el-Latn">${c.t('sophro.ouverture.r3')}</span><span class="racine-sens">${c.t('sophro.ouverture.r3s')}</span></span>
    </p>
    <h1 class="ouv-sophro-titre ouv-titre" data-anime="gsap"><span class="ligne-masque"><span class="ouv-ligne">${c.tb('sophro.ouverture.titre')}</span></span></h1>
    <p class="ouv-sophro-texte masque-ecran-tres-bas ouv" data-anime="gsap">${c.t('sophro.ouverture.texte')}</p>
    <p class="ouv-actions ouv" data-anime="gsap">${rdv(c, { attrs: 'data-action-principale' })}</p>
    <p class="info-cle ouv" data-info-cle data-anime="gsap"><span>${c.t('sophro.ouverture.info')}</span></p>
  </div>
</section>

<section class="bloc techniques" id="techniques">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre">${c.t('sophro.techniques.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('sophro.techniques.titre')}</h2>
    </div>
    <ul class="techniques-grille">${c.donnees.techniques.map((t, i) => html`<li class="technique">
      ${c.media({ nom: t.image, alt: t.titre, classe: 'technique-media', sizes: '(max-width: 760px) 100vw, 30vw', attrs: 'data-anime="rideau"' })}
      <span class="technique-n">${String(i + 1)}</span>
      <h3>${t.titre}</h3>
      <p>${t.texte}</p>
    </li>`)}</ul>
  </div>
</section>

${respiration(c, { variante: 'longue', titre: c.tb('accueil.respiration.titreLong') })}

<section class="bloc publics" id="pour-qui">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre">${c.t('sophro.publics.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('sophro.publics.titre')}</h2>
    </div>
    <ul class="publics-grille" data-anime="cascade">
      ${[['adultes', 'adulte', 'magenta', 1], ['ados', 'ado', 'sarcelle', 0.8], ['enfants', 'enfant', 'sable', 0.62]].map(([k, id, coul, e]) => html`<li class="public" style="--echelle:${e}">
        <span class="public-goutte">${goutte(coul)}</span>
        <h3>${c.t(`sophro.publics.${k}`)}</h3>
        <p>${c.t(`sophro.publics.${k}Texte`)}</p>
        <p class="public-prix"><strong data-prix>${tarif(c, id).prix}</strong> <span>${tarif(c, id).duree}</span></p>
      </li>`)}
    </ul>
  </div>
</section>

<section class="bloc domaines" id="domaines">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre">${c.t('sophro.domaines.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('sophro.domaines.titre')}</h2>
    </div>
    <ol class="axes" data-anime="cascade">
      <li><span>1</span>${c.t('sophro.domaines.a1')}</li>
      <li><span>2</span>${c.t('sophro.domaines.a2')}</li>
      <li><span>3</span>${c.t('sophro.domaines.a3')}</li>
    </ol>
    <ul class="domaines-liste" data-anime="cascade">${c.donnees.domaines.map((d) => html`<li id="domaine-${d.id}"><div><h3>${d.nom}</h3><p>${d.texte}</p></div></li>`)}</ul>
    <p class="note-medicale encadre">${c.t('commun.medical')}</p>
  </div>
</section>

<section class="bloc faq" id="questions">
  <div class="conteneur faq-grille">
    <div class="faq-tete">
      <p class="surtitre">${c.t('sophro.faq.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('sophro.faq.titre')}</h2>
      ${c.media({ nom: 'grok/tisane', alt: c.s('sophro.faq.alt'), classe: 'faq-media', sizes: '(max-width: 760px) 100vw, 34vw', attrs: 'data-fx="parallaxe"' })}
    </div>
    <div class="faq-liste" data-anime="cascade">${c.donnees.faq.map((f) => html`<details class="faq-item"><summary>${f.q}</summary><p>${f.r}</p></details>`)}</div>
  </div>
</section>

${appel(c, { titre: c.tb('sophro.appel.titre'), texte: c.t('sophro.appel.texte') })}
`;
