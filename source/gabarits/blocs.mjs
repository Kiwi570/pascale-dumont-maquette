/* Blocs communs aux pages : bouton de rendez-vous (Resalib, nouvel onglet) et appel final. */
import { html, brut } from '../../outils/gabarit.mjs';
import { goutte } from './gouttes.mjs';

export const rdv = (c, { classe = 'bouton', texte, attrs = '' } = {}) => {
  const t = texte || c.s('commun.actionEntete');
  return html`<a class="${classe}" href="${c.site.contact.resalib}" target="_blank" rel="noopener" aria-label="${t} ${c.s('commun.nouvelOnglet')}"${brut(attrs ? ' ' + attrs : '')}>${t}</a>`;
};

/* Appel final, sur fond taupe : ondes qui s'élargissent derrière le titre (effet « ondes »). */
export const appel = (c, { titre, texte, id = 'appel' } = {}) => html`<section class="appel" id="${id}">
  <div class="conteneur appel-contenu">
    <span class="appel-source">${goutte('magenta', 'goutte appel-goutte')}<svg class="ondes ondes--appel" viewBox="0 0 600 120" aria-hidden="true" data-effet="ondes" data-superpose>${brut([0, 1, 2, 3].map(() => '<ellipse cx="300" cy="60" rx="150" ry="22"/>').join(''))}</svg></span>
    <h2 data-anime="lignes">${titre}</h2>
    <p data-anime>${texte}</p>
    <p class="appel-actions" data-anime>
      ${rdv(c, { attrs: 'data-survol="magnetique"' })}
      <a class="bouton bouton--clair" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} ${c.site.contact.telephone}</a>
    </p>
    <p class="appel-note">${c.t('commun.medical')}</p>
  </div>
</section>`;
