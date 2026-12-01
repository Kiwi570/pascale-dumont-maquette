/* Entreprises : ouverture plein cadre (salle prête pour une séance collective) ; quatre enjeux ; trois formats ;
   demande de devis en trois étapes avec récapitulatif (simulée) ; appel final. */
import { html } from '../../outils/gabarit.mjs';
import { goutte } from '../gabarits/gouttes.mjs';

export const page = { cle: 'entreprises', fichier: 'entreprises', imagePartage: 'grok/salle-entreprise-1280.webp' };

const F = ['f1', 'f2', 'f3', 'f4', 'f5'];
const T = ['t1', 't2', 't3', 't4', 't5'];

export default (c) => html`
<section class="ouv-entreprise ecran" id="debut">
  ${c.media({ nom: 'grok/salle-entreprise', alt: c.s('entreprises.ouverture.alt'), priorite: true, classe: 'ouv-entreprise-fond', cadrage: '72% 55%', cadrageMobile: '60% 70%', sizes: '100vw', attrs: 'data-effet="ouverture-entreprise" data-iris-centre' })}
  <div class="conteneur ouv-entreprise-contenu">
    <div class="ouv-entreprise-carte">
      <p class="surtitre ouv" data-anime="gsap">${c.t('entreprises.ouverture.surtitre')}</p>
      <h1 class="ouv-titre" data-anime="gsap"><span class="ligne-masque"><span class="ouv-ligne">${c.tb('entreprises.ouverture.titre')}</span></span></h1>
      <p class="masque-ecran-tres-bas ouv" data-anime="gsap">${c.t('entreprises.ouverture.texte')}</p>
      <p class="ouv-actions ouv" data-anime="gsap"><a class="bouton" href="#devis" data-action-principale data-sans-transition>${c.t('entreprises.ouverture.action')}</a> <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
      <p class="info-cle ouv" data-info-cle data-anime="gsap">${goutte('sarcelle')}<span>${c.t('entreprises.ouverture.info')}</span></p>
    </div>
  </div>
</section>

<section class="bloc enjeux" id="enjeux">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre">${c.t('entreprises.enjeux.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('entreprises.enjeux.titre')}</h2>
    </div>
    <ol class="enjeux-liste" data-anime="cascade">
      ${[1, 2, 3, 4].map((i) => html`<li><span class="enjeu-n">${String(i).padStart(2, '0')}</span>${goutte(['magenta', 'sarcelle', 'sable', 'taupe'][i - 1])}<h3>${c.t(`entreprises.enjeux.e${i}`)}</h3></li>`)}
    </ol>
  </div>
</section>

<section class="bloc formats" id="formats">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre">${c.t('entreprises.formats.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('entreprises.formats.titre')}</h2>
    </div>
    <ul class="formats-grille" data-anime="cascade">${c.donnees.formats.map((f, i) => html`<li class="format" data-survol="incline">
      <span class="format-gouttes" aria-hidden="true">${[0, 1, 2].slice(0, i === 0 ? 1 : 3).map((k) => goutte(['magenta', 'sarcelle', 'sable'][k]))}</span>
      <h3>${f.titre}</h3>
      <p class="format-detail">${f.detail}</p>
      <p>${f.texte}</p>
    </li>`)}</ul>
    <p class="benefices" data-anime>${c.t('entreprises.formats.benefices')}</p>
  </div>
</section>

<section class="bloc devis" id="devis">
  <div class="conteneur devis-grille">
    <div class="devis-tete">
      <p class="surtitre">${c.t('entreprises.devis.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('entreprises.devis.titre')}</h2>
      <p data-anime>${c.t('entreprises.devis.texte')}</p>
      <aside class="recap" aria-live="polite" data-recap>
        <p class="recap-titre">${c.t('entreprises.devis.recap')}</p>
        <dl>
          <div><dt>${c.t('entreprises.devis.q1')}</dt><dd data-recap-format>${c.t('entreprises.devis.recapVide')}</dd></div>
          <div><dt>${c.t('entreprises.devis.effectif')}</dt><dd data-recap-effectif>12 ${c.t('entreprises.devis.personnes')}</dd></div>
          <div><dt>${c.t('entreprises.devis.theme')}</dt><dd data-recap-theme>${c.t('entreprises.devis.recapVide')}</dd></div>
        </dl>
        <p class="recap-note" data-recap-groupe hidden>${c.t('entreprises.devis.groupe')}</p>
      </aside>
    </div>
    <form class="formulaire devis-form" data-formulaire data-etapes data-erreur-format="${c.s('entreprises.devis.erreurFormat')}" action="#" novalidate>
      <ol class="devis-etapes" aria-hidden="true"><li class="actif">1</li><li>2</li><li>3</li></ol>
      <fieldset class="etape" data-etape="1">
        <legend>${c.t('entreprises.devis.etape')} 1 ${c.t('entreprises.devis.sur')} · ${c.t('entreprises.devis.q1')}</legend>
        <div class="choix">${F.map((k, i) => html`<label class="choix-item"><input type="radio" name="format" value="${c.s(`entreprises.devis.${k}`)}"${i === 0 ? ' required' : ''}><span>${c.t(`entreprises.devis.${k}`)}</span></label>`)}</div>
        <p class="etape-actions"><button type="button" class="bouton" data-suivant>${c.t('entreprises.devis.suivant')}</button></p>
      </fieldset>
      <fieldset class="etape" data-etape="2" hidden>
        <legend>${c.t('entreprises.devis.etape')} 2 ${c.t('entreprises.devis.sur')} · ${c.t('entreprises.devis.q2')}</legend>
        <div class="champ"><label for="d-effectif">${c.t('entreprises.devis.effectif')} : <output data-effectif-sortie for="d-effectif">12</output></label><input id="d-effectif" name="effectif" type="range" min="1" max="60" value="12"></div>
        <div class="champ"><label for="d-theme">${c.t('entreprises.devis.theme')}</label><select id="d-theme" name="theme">${T.map((k) => html`<option>${c.t(`entreprises.devis.${k}`)}</option>`)}</select></div>
        <p class="etape-actions"><button type="button" class="bouton bouton--contour" data-precedent>${c.t('entreprises.devis.precedent')}</button> <button type="button" class="bouton" data-suivant>${c.t('entreprises.devis.suivant')}</button></p>
      </fieldset>
      <fieldset class="etape" data-etape="3" hidden>
        <legend>${c.t('entreprises.devis.etape')} 3 ${c.t('entreprises.devis.sur')} · ${c.t('entreprises.devis.q3')}</legend>
        <div class="champ"><label for="d-entreprise">${c.t('entreprises.devis.entreprise')}</label><input id="d-entreprise" name="entreprise" autocomplete="organization" required></div>
        <div class="champ"><label for="d-nom">${c.t('entreprises.devis.nom')}</label><input id="d-nom" name="nom" autocomplete="name" required></div>
        <div class="champ"><label for="d-email">${c.t('entreprises.devis.email')}</label><input id="d-email" name="email" type="email" autocomplete="email" required></div>
        <div class="champ"><label for="d-tel">${c.t('entreprises.devis.tel')}</label><input id="d-tel" name="tel" type="tel" autocomplete="tel"></div>
        <div class="champ"><label for="d-message">${c.t('entreprises.devis.message')}</label><textarea id="d-message" name="message" rows="4"></textarea></div>
        <p class="mention-donnees">${c.tb('entreprises.devis.donnees')}</p>
        <p class="etape-actions"><button type="button" class="bouton bouton--contour" data-precedent>${c.t('entreprises.devis.precedent')}</button> <button type="submit" class="bouton">${c.t('entreprises.devis.envoyer')}</button></p>
      </fieldset>
      <p data-message-envoi data-texte="${c.s('commun.envoiSimule')}" role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

<section class="appel" id="appel">
  <div class="conteneur appel-contenu">
    <span class="appel-source">${goutte('magenta', 'goutte appel-goutte')}<svg class="ondes ondes--appel" viewBox="0 0 600 120" aria-hidden="true" data-effet="ondes" data-superpose><ellipse cx="300" cy="60" rx="150" ry="22"/><ellipse cx="300" cy="60" rx="150" ry="22"/><ellipse cx="300" cy="60" rx="150" ry="22"/><ellipse cx="300" cy="60" rx="150" ry="22"/></svg></span>
    <h2 data-anime="lignes">${c.tb('entreprises.appel.titre')}</h2>
    <p data-anime>${c.t('entreprises.appel.texte')}</p>
    <p class="appel-actions" data-anime><a class="bouton" href="mailto:${c.site.contact.email}?subject=${encodeURIComponent(c.s('entreprises.appel.objet'))}">${c.t('entreprises.appel.email')}</a> <a class="bouton bouton--clair" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} ${c.site.contact.telephone}</a></p>
    <p class="appel-note">${c.t('commun.medical')}</p>
  </div>
</section>
`;
