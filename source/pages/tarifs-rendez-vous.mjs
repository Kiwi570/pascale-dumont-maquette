/* Tarifs et rendez-vous : le prix en très grand (une goutte tombe, son onde s'ouvre sous le prix), la tisane ;
   tous les tarifs et les conditions ; réserver en trois temps ; écrire à Pascale (formulaire simulé), coordonnées, plan. */
import { html } from '../../outils/gabarit.mjs';
import { goutte, TRACES } from '../gabarits/gouttes.mjs';
import { rdv } from '../gabarits/blocs.mjs';

export const page = { cle: 'tarifs-rendez-vous', fichier: 'tarifs-rendez-vous', imagePartage: 'grok/tisane-1168.webp' };

export default (c) => html`
<section class="ouv-rdv" id="debut">
  <div class="conteneur ouv-rdv-grille">
    <div class="ouv-rdv-texte">
      <p class="surtitre ouv" data-anime="gsap">${c.t('rdv.ouverture.surtitre')}</p>
      <h1 class="ouv-titre" data-anime="gsap"><span class="ligne-masque"><span class="ouv-ligne">${c.tb('rdv.ouverture.titre')}</span></span></h1>
      <div class="prix-geant" data-effet="goutte-prix">
        ${goutte('magenta', 'goutte prix-goutte')}
        <svg class="prix-onde" viewBox="0 0 300 60" aria-hidden="true" data-superpose><ellipse cx="150" cy="30" rx="70" ry="10"/><ellipse cx="150" cy="30" rx="70" ry="10"/><ellipse cx="150" cy="30" rx="70" ry="10"/></svg>
        <strong data-prix class="ouv" data-anime="gsap">${c.t('rdv.ouverture.prix')}</strong>
      </div>
      <p class="prix-texte ouv" data-anime="gsap">${c.t('rdv.ouverture.prixTexte')}</p>
      <p class="ouv-actions ouv" data-anime="gsap">${rdv(c, { texte: c.s('commun.resalib'), attrs: 'data-action-principale data-survol="magnetique"' })} <a class="bouton bouton--contour" href="#contact" data-sans-transition>${c.t('rdv.contact.titreCourt')}</a></p>
      <p class="info-cle ouv" data-info-cle data-anime="gsap">${goutte('sarcelle')}<span>${c.t('rdv.ouverture.info')}</span></p>
    </div>
    ${c.media({ nom: 'grok/tisane', alt: c.s('rdv.ouverture.alt'), priorite: true, classe: 'ouv-rdv-media', cadrage: '45% 55%', sizes: '(max-width: 760px) 100vw, 38vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
  </div>
</section>

<section class="bloc grille-tarifs" id="tarifs">
  <div class="conteneur tarifs-grille">
    <div>
      <p class="surtitre">${c.t('rdv.grille.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('rdv.grille.titre')}</h2>
      <ul class="tarifs-liste" data-anime="cascade">${c.donnees.tarifs.map((t) => html`<li id="tarif-${t.id}"><span class="tarif-nom">${t.nom}<small>${t.note}</small></span><span class="tarif-duree">${t.duree}</span><strong class="tarif-prix" data-prix>${t.prix}</strong></li>`)}</ul>
    </div>
    <div class="conditions">
      <p class="surtitre">${c.t('rdv.conditions.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('rdv.conditions.titre')}</h2>
      <dl data-anime="cascade">
        <div><dt>${goutte('magenta')}${c.t('rdv.conditions.c1t')}</dt><dd>${c.t('accueil.tarifs.annulation')}</dd></div>
        <div><dt>${goutte('sarcelle')}${c.t('rdv.conditions.c2t')}</dt><dd>${c.t('accueil.tarifs.paiement')}</dd></div>
        <div><dt>${goutte('sable')}${c.t('rdv.conditions.c3t')}</dt><dd>${c.t('rdv.conditions.c3')}</dd></div>
        <div><dt>${goutte('taupe')}${c.t('rdv.conditions.c4t')}</dt><dd>${c.t('rdv.conditions.c4')}</dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="bloc etapes" id="reserver">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre">${c.t('rdv.etapes.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('rdv.etapes.titre')}</h2>
    </div>
    <div class="etapes-scene">
      <svg class="etapes-trait" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M20 20 C 260 -6, 420 46, 500 20 S 780 -6, 980 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>
      <ol class="etapes-liste" data-anime="cascade">
        <li>${goutte('magenta')}<h3>${c.t('rdv.etapes.e1t')}</h3><p>${c.t('rdv.etapes.e1')}</p><a class="lien-fleche" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></li>
        <li>${goutte('sarcelle')}<h3>${c.t('rdv.etapes.e2t')}</h3><p>${c.t('rdv.etapes.e2')}</p>${rdv(c, { classe: 'lien-fleche', texte: c.s('commun.resalib') })}</li>
        <li>${goutte('sable')}<h3>${c.t('rdv.etapes.e3t')}</h3><p>${c.t('rdv.etapes.e3')}</p><a class="lien-fleche" href="${c.site.contact.itineraire}" target="_blank" rel="noopener" aria-label="${c.s('commun.itineraire')} ${c.s('commun.nouvelOnglet')}">${c.t('commun.itineraire')}</a></li>
      </ol>
    </div>
  </div>
</section>

<section class="bloc contact" id="contact">
  <div class="conteneur contact-grille">
    <div class="contact-infos">
      <p class="surtitre">${c.t('rdv.contact.surtitre')}</p>
      <h2 data-anime="lignes">${c.tb('rdv.contact.titre')}</h2>
      <p data-anime>${c.t('rdv.contact.texte')}</p>
      <ul class="coordonnees" data-anime="cascade">
        <li><span>${c.t('rdv.contact.tel')}</span><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></li>
        <li><span>${c.t('rdv.contact.email')}</span><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></li>
        <li><span>${c.t('rdv.contact.adresse')}</span><address>${c.site.contact.adresse}</address></li>
      </ul>
      <figure class="plan" data-visuel data-effet="plan-ondes">
        <svg viewBox="0 0 400 240" role="img" aria-label="${c.s('rdv.contact.carte')}">
          <rect width="400" height="240" rx="18" class="plan-fond"/>
          <path class="plan-route" d="M-10 170 C 90 150, 160 190, 250 160 S 360 120, 420 140"/>
          <path class="plan-route plan-route--fine" d="M120 -10 C 140 60, 170 110, 200 130 S 240 200, 230 260"/>
          <path class="plan-eau" d="M-10 60 C 70 40, 130 80, 200 54 S 330 20, 420 44"/>
          <g class="plan-point" transform="translate(205 128)">
            <ellipse class="plan-onde" rx="40" ry="11"/><ellipse class="plan-onde" rx="40" ry="11"/><ellipse class="plan-onde" rx="40" ry="11"/>
            <svg x="-12" y="-40" width="24" height="37" viewBox="17 461 140 214"><path fill="#C61C63" d="${TRACES.magenta}"/></svg>
          </g>
          <text x="226" y="122" class="plan-texte">${c.t('rdv.contact.carteSud')}</text>
        </svg>
        <figcaption>${c.t('rdv.contact.carte')} · <a class="lien-fleche" href="${c.site.contact.itineraire}" target="_blank" rel="noopener" aria-label="${c.s('commun.itineraire')} ${c.s('commun.nouvelOnglet')}">${c.t('commun.itineraire')}</a></figcaption>
      </figure>
    </div>
    <form class="formulaire contact-form" data-formulaire action="#" novalidate>
      <div class="champs-2">
        <div class="champ"><label for="c-nom">${c.t('rdv.contact.nom')}</label><input id="c-nom" name="nom" autocomplete="family-name" required></div>
        <div class="champ"><label for="c-prenom">${c.t('rdv.contact.prenom')}</label><input id="c-prenom" name="prenom" autocomplete="given-name" required></div>
      </div>
      <div class="champs-2">
        <div class="champ"><label for="c-tel">${c.t('rdv.contact.tel')}</label><input id="c-tel" name="tel" type="tel" autocomplete="tel"></div>
        <div class="champ"><label for="c-email">${c.t('rdv.contact.email')}</label><input id="c-email" name="email" type="email" autocomplete="email" required></div>
      </div>
      <div class="champ"><label for="c-sujet">${c.t('rdv.contact.sujet')}</label>
        <select id="c-sujet" name="sujet">
          <option value="premiere">${c.t('rdv.contact.s1')}</option>
          <option value="enfant">${c.t('rdv.contact.s2')}</option>
          <option value="collective">${c.t('rdv.contact.s3')}</option>
          <option value="entreprise">${c.t('rdv.contact.s4')}</option>
          <option value="autre">${c.t('rdv.contact.s5')}</option>
        </select></div>
      <div class="champ"><label for="c-message">${c.t('rdv.contact.message')}</label><textarea id="c-message" name="message" rows="5" required></textarea></div>
      <p class="mention-donnees">${c.tb('rdv.contact.donnees')}</p>
      <button type="submit" class="bouton">${c.t('rdv.contact.envoyer')}</button>
      <p data-message-envoi data-texte="${c.s('commun.envoiSimule')}" role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>
`;
