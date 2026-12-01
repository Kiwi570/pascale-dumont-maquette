/* Page 404 aux couleurs de Pascale Dumont : ponton dans la brume. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', partage: false };

export default (c) => html`
<section class="introuvable" id="debut">
  ${c.media({ nom: 'grok/404-eau', alt: c.s('introuvable.alt'), priorite: true, classe: 'introuvable-fond', cadrage: '50% 70%', sizes: '100vw', attrs: 'data-fx="parallaxe" data-iris-centre' })}
  <div class="conteneur introuvable-texte">
    <h1 class="ouv-titre" data-anime="gsap"><span class="ligne-masque"><span class="ouv-ligne">${c.tb('introuvable.titre')}</span></span></h1>
    <p class="ouv" data-anime="gsap">${c.t('introuvable.texte')}</p>
    <p class="ouv" data-anime="gsap">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
  </div>
</section>
`;
