/* Blocs communs aux pages : bouton de rendez-vous (Resalib, nouvel onglet), appel final, exercice « Une minute avec la goutte ». */
import { html, brut } from '../../outils/gabarit.mjs';
import { goutte, TRACES } from './gouttes.mjs';

export const rdv = (c, { classe = 'bouton', texte, attrs = '' } = {}) => {
  const t = texte || c.s('commun.actionEntete');
  return html`<a class="${classe} lien-resalib" href="${c.site.contact.resalib}" target="_blank" rel="noopener" aria-label="${t} ${c.s('commun.nouvelOnglet')}"${brut(attrs ? ' ' + attrs : '')}>${t}</a>`;
};

/* Appel final, sur fond taupe : ondes qui s'élargissent depuis la goutte (effet « ondes »). Titre et texte propres à chaque page. */
export const appel = (c, { titre, texte, id = 'appel' } = {}) => html`<section class="appel" id="${id}">
  <div class="conteneur appel-contenu">
    <span class="appel-source">${goutte('magenta', 'goutte appel-goutte')}<svg class="ondes ondes--appel" viewBox="0 0 600 120" aria-hidden="true" data-effet="ondes" data-superpose>${brut([0, 1, 2, 3].map(() => '<ellipse cx="300" cy="60" rx="150" ry="22"/>').join(''))}</svg></span>
    <h2 data-anime="lignes">${titre}</h2>
    <p data-anime>${texte}</p>
    <p class="appel-actions" data-anime>
      ${rdv(c, { attrs: 'data-survol="magnetique"' })}
      <a class="bouton bouton--clair" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appelOffert')}</a>
    </p>
    <p class="appel-note">${c.t('commun.medical')}</p>
  </div>
</section>`;

/* « Une minute avec la goutte » : la goutte du logo se remplit à l'inspiration et se vide à l'expiration (5 cycles). */
export const respiration = (c, { variante = 'courte', titre } = {}) => {
  const vague = 'M-140 0 C -105 -9 -70 -9 -35 0 S 35 9 70 0 S 140 -9 175 0 S 245 9 280 0 S 350 -9 385 0 V 320 H -140 Z';
  return html`<section class="respiration respiration--${variante}" id="respirer">
  <div class="conteneur respiration-grille">
    <div class="respiration-texte">
      <p class="surtitre">${c.t('accueil.respiration.surtitre')}</p>
      <h2 data-anime="lignes">${titre || c.tb('accueil.respiration.titre')}</h2>
      <p data-anime>${c.t('accueil.respiration.texte')}</p>
      <p class="respiration-actions">
        <button type="button" class="bouton" data-respirer aria-pressed="false" data-commencer="${c.s('accueil.respiration.commencer')}" data-arreter="${c.s('accueil.respiration.arreter')}">${c.t('accueil.respiration.commencer')}</button>
        <span class="respiration-compte" data-respiration-compte data-modele="${c.s('accueil.respiration.compte')}"></span>
      </p>
      <p class="respiration-fin" data-respiration-fin hidden>${c.t('accueil.respiration.fin')} ${rdv(c, { classe: 'lien-fleche' })}</p>
      <p class="note-medicale">${c.t('accueil.respiration.note')}</p>
    </div>
    <figure class="respiration-goutte" data-visuel>
      <svg class="respiration-svg" viewBox="7 451 160 234" aria-hidden="true" data-effet="respiration-goutte">
        <defs><clipPath id="respiration-clip"><path d="${TRACES.magenta}"/></clipPath></defs>
        <path class="respiration-fond" d="${TRACES.magenta}"/>
        <g clip-path="url(#respiration-clip)"><g class="respiration-liquide" transform="translate(0 640)"><path class="respiration-vague" d="${vague}"/><path class="respiration-vague respiration-vague--2" d="${vague}"/></g></g>
        <path class="respiration-trait" d="${TRACES.magenta}"/>
      </svg>
      <svg class="ondes ondes--respiration" viewBox="0 0 600 120" aria-hidden="true" data-superpose>${brut([0, 1, 2].map(() => '<ellipse cx="300" cy="60" rx="150" ry="22"/>').join(''))}</svg>
      <figcaption class="respiration-consigne" data-respiration-consigne data-pret="${c.s('accueil.respiration.pret')}" data-inspirez="${c.s('accueil.respiration.inspirez')}" data-soufflez="${c.s('accueil.respiration.soufflez')}" aria-live="polite">${c.t('accueil.respiration.pret')}</figcaption>
    </figure>
  </div>
</section>`;
};
