# Rapport d’audit

Projet : `pascale-dumont-maquette` · 01/12/2026 17:35:22 · 16 min · 6 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/qui-suis-je,/la-sophrologie,/entreprises,/tarifs-rendez-vous,/404

## Résumé

- Statut : **66 échec(s)**
- Passe : `20261201-161930-rapide-cible` · version ?v=1
- Échecs : **66**
- À regarder : **50**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (36), films d’ouverture (10), films de transition (10), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (4), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (8), souris immobile (7), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en vague |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### image de partage (5)

- **image de partage** — `entreprises.html` — fichier introuvable : /assets/partage/entreprises-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `la-sophrologie.html` — fichier introuvable : /assets/partage/la-sophrologie-fr.jpg
- **image de partage** — `qui-suis-je.html` — fichier introuvable : /assets/partage/qui-suis-je-fr.jpg
- **image de partage** — `tarifs-rendez-vous.html` — fichier introuvable : /assets/partage/tarifs-rendez-vous-fr.jpg

### texte sous 12 px (12)

- **texte sous 12 px** — `/` — div.entete-rangee > a.entete-logo > span.entete-nom > small « SOPHROLOGUE » — 10.9 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte sous 12 px** — `/` — div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p.pied-nom:nth-of-type(1) > small « SOPHROLOGUE » — 10.9 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte sous 12 px** — `/404` — div.entete-rangee > a.entete-logo > span.entete-nom > small « SOPHROLOGUE » — 10.9 px _(390×844 normal, 390×844 sansJs, 1366×768 normal, 844×390 normal, 320×568 sansJs, 390×844 sansWebgl)_
- **texte sous 12 px** — `/404` — div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p.pied-nom:nth-of-type(1) > small « SOPHROLOGUE » — 10.9 px _(390×844 normal, 390×844 sansJs, 1366×768 normal, 844×390 normal, 320×568 sansJs, 390×844 sansWebgl)_
- **texte sous 12 px** — `/entreprises` — div.entete-rangee > a.entete-logo > span.entete-nom > small « SOPHROLOGUE » — 10.9 px _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte sous 12 px** — `/entreprises` — div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p.pied-nom:nth-of-type(1) > small « SOPHROLOGUE » — 10.9 px _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte sous 12 px** — `/la-sophrologie` — div.entete-rangee > a.entete-logo > span.entete-nom > small « SOPHROLOGUE » — 10.9 px _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte sous 12 px** — `/la-sophrologie` — div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p.pied-nom:nth-of-type(1) > small « SOPHROLOGUE » — 10.9 px _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte sous 12 px** — `/qui-suis-je` — div.entete-rangee > a.entete-logo > span.entete-nom > small « SOPHROLOGUE » — 10.9 px _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/qui-suis-je` — div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p.pied-nom:nth-of-type(1) > small « SOPHROLOGUE » — 10.9 px _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/tarifs-rendez-vous` — div.entete-rangee > a.entete-logo > span.entete-nom > small « SOPHROLOGUE » — 10.9 px _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte sous 12 px** — `/tarifs-rendez-vous` — div.conteneur.pied-grille:nth-of-type(1) > div.pied-marque:nth-of-type(1) > p.pied-nom:nth-of-type(1) > small « SOPHROLOGUE » — 10.9 px _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### texte coupé (13)

- **texte coupé** — `/` — div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(1) > span.hero-ligne.ouv-ligne « Respirer, » — coupé par section#debut > div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(1) « Respirer, » _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte coupé** — `/` — div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(2) > span.hero-ligne.ouv-ligne « se poser, » — coupé par section#debut > div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(2) « se poser, » _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte coupé** — `/` — div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(3) > em.hero-ligne.ouv-ligne « rendre possible. » — coupé par section#debut > div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(3) « rendre possible. » _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte coupé** — `/404` — div.conteneur.introuvable-texte > h1 > span.ligne-masque > span.ouv-ligne « Respirez : cette page n’existe pas. » — coupé par section#debut > div.conteneur.introuvable-texte > h1 > span.ligne-masque « Respirez : cette page n’existe pas. » _(390×844 normal, 390×844 sansJs, 1366×768 normal, 844×390 normal, 320×568 sansJs, 390×844 sansWebgl)_
- **texte coupé** — `/entreprises` — div.ouv-entreprise-carte > h1 > span.ligne-masque > span.ouv-ligne « Prendre soin de ceux qui travaillent » — coupé par div.conteneur.ouv-entreprise-contenu > div.ouv-entreprise-carte > h1 > span.ligne-masque « Prendre soin de ceux qui travaillent » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte coupé** — `/entreprises` — h1 > span.ligne-masque > span.ouv-ligne > em « ceux qui travaillent » — coupé par div.conteneur.ouv-entreprise-contenu > div.ouv-entreprise-carte > h1 > span.ligne-masque « Prendre soin de ceux qui travaillent » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte coupé** — `/la-sophrologie` — div.conteneur.ouv-sophro-contenu > h1.ouv-sophro-titre > span.ligne-masque > span.ouv-ligne « La science de l’esprit harmonieux » — coupé par section#debut > div.conteneur.ouv-sophro-contenu > h1.ouv-sophro-titre > span.ligne-masque « La science de l’esprit harmonieux » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte coupé** — `/la-sophrologie` — h1.ouv-sophro-titre > span.ligne-masque > span.ouv-ligne > em « harmonieux » — coupé par section#debut > div.conteneur.ouv-sophro-contenu > h1.ouv-sophro-titre > span.ligne-masque « La science de l’esprit harmonieux » _(1366×768 normal, 844×390 normal)_
- **texte coupé** — `/la-sophrologie` — div.conteneur.ouv-sophro-contenu > p.racines:nth-of-type(2) > span.racine:nth-of-type(3) > span.racine-mot:nth-of-type(1) « Logos » — coupé par section#debut « Illustration générée LA SOPHROLOGIE Sôs HARMONIEUX » _(320×568 sansJs)_
- **texte coupé** — `/qui-suis-je` — div.conteneur.ouv-qui-tete:nth-of-type(1) > h1.titre-geant > span.ligne-masque > span.ouv-ligne « De la communication à l’écoute » — coupé par section#debut > div.conteneur.ouv-qui-tete:nth-of-type(1) > h1.titre-geant > span.ligne-masque « De la communication à l’écoute » _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte coupé** — `/qui-suis-je` — h1.titre-geant > span.ligne-masque > span.ouv-ligne > em « l’écoute » — coupé par section#debut > div.conteneur.ouv-qui-tete:nth-of-type(1) > h1.titre-geant > span.ligne-masque « De la communication à l’écoute » _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte coupé** — `/tarifs-rendez-vous` — div.ouv-rdv-texte > h1 > span.ligne-masque > span.ouv-ligne « Une heure pour vous » — coupé par div.conteneur.ouv-rdv-grille > div.ouv-rdv-texte > h1 > span.ligne-masque « Une heure pour vous » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte coupé** — `/tarifs-rendez-vous` — h1 > span.ligne-masque > span.ouv-ligne > em « pour vous » — coupé par div.conteneur.ouv-rdv-grille > div.ouv-rdv-texte > h1 > span.ligne-masque « Une heure pour vous » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### textes qui se chevauchent (9)

- **textes qui se chevauchent** — `/` — div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(1) > span.hero-ligne.ouv-ligne « Respirer, » — avec div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(2) > span.hero-ligne.ouv-ligne « se poser, » _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(2) > span.hero-ligne.ouv-ligne « se poser, » — avec div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(3) > em.hero-ligne.ouv-ligne « rendre possible. » _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — div.conteneur.tarifs-grille > aside.avis > div.avis-note > strong « 5/5 » — avec section#tarifs > div.conteneur.tarifs-grille > aside.avis > p.avis-detail:nth-of-type(1) « 47 avis sur Resalib, relevés en décembre 2026 » _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/la-sophrologie` — div.conteneur.ouv-sophro-contenu > p.racines:nth-of-type(2) > span.racine:nth-of-type(1) > span.racine-mot:nth-of-type(1) « Sôs » — avec div.conteneur.ouv-sophro-contenu > p.racines:nth-of-type(2) > span.racine:nth-of-type(1) > span.racine-sens:nth-of-type(2) « HARMONIEUX » _(1366×768 normal)_
- **textes qui se chevauchent** — `/la-sophrologie` — div.conteneur.ouv-sophro-contenu > p.racines:nth-of-type(2) > span.racine:nth-of-type(2) > span.racine-mot:nth-of-type(1) « Phren » — avec div.conteneur.ouv-sophro-contenu > p.racines:nth-of-type(2) > span.racine:nth-of-type(2) > span.racine-sens:nth-of-type(2) « ESPRIT » _(1366×768 normal)_
- **textes qui se chevauchent** — `/la-sophrologie` — div.conteneur.ouv-sophro-contenu > p.racines:nth-of-type(2) > span.racine:nth-of-type(3) > span.racine-mot:nth-of-type(1) « Logos » — avec div.conteneur.ouv-sophro-contenu > p.racines:nth-of-type(2) > span.racine:nth-of-type(3) > span.racine-sens:nth-of-type(2) « SCIENCE » _(1366×768 normal)_
- **textes qui se chevauchent** — `/tarifs-rendez-vous` — div.ouv-rdv-texte > h1 > span.ligne-masque > span.ouv-ligne « Une heure pour vous » — avec div.conteneur.ouv-rdv-grille > div.ouv-rdv-texte > div.prix-geant > strong.ouv « 60 € » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/tarifs-rendez-vous` — h1 > span.ligne-masque > span.ouv-ligne > em « pour vous » — avec div.conteneur.ouv-rdv-grille > div.ouv-rdv-texte > div.prix-geant > strong.ouv « 60 € » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs)_
- **textes qui se chevauchent** — `/tarifs-rendez-vous` — div.conteneur.ouv-rdv-grille > div.ouv-rdv-texte > div.prix-geant > strong.ouv « 60 € » — avec section#debut > div.conteneur.ouv-rdv-grille > div.ouv-rdv-texte > p.prix-texte.ouv:nth-of-type(2) « la séance individuelle adulte, au cabinet ou à dis » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### contraste insuffisant (17)

- **contraste insuffisant** — `/` — section#commencer > div.conteneur > div.tete-section > p.surtitre « COMMENCER » — 4.45:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/` — section#cabinet > div.cabinet-texte.conteneur:nth-of-type(2) > p.surtitre:nth-of-type(1) « LE CABINET » — 4.45:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/entreprises` — div.conteneur > ol.enjeux-liste.fx-fini > li:nth-of-type(1) > span.enjeu-n « 01 » — 1.32:1 (minimum 3:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/entreprises` — div.conteneur > ol.enjeux-liste.fx-fini > li:nth-of-type(2) > span.enjeu-n « 02 » — 1.32:1 (minimum 3:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/entreprises` — div.conteneur > ol.enjeux-liste.fx-fini > li:nth-of-type(3) > span.enjeu-n « 03 » — 1.32:1 (minimum 3:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/entreprises` — div.conteneur > ol.enjeux-liste.fx-fini > li:nth-of-type(4) > span.enjeu-n « 04 » — 1.32:1 (minimum 3:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/entreprises` — section#formats > div.conteneur > div.tete-section > p.surtitre « FORMATS » — 4.45:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/entreprises` — div.conteneur > ol.enjeux-liste > li:nth-of-type(1) > span.enjeu-n « 01 » — 1.32:1 (minimum 3:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/entreprises` — div.conteneur > ol.enjeux-liste > li:nth-of-type(2) > span.enjeu-n « 02 » — 1.32:1 (minimum 3:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/entreprises` — div.conteneur > ol.enjeux-liste > li:nth-of-type(3) > span.enjeu-n « 03 » — 1.32:1 (minimum 3:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/entreprises` — div.conteneur > ol.enjeux-liste > li:nth-of-type(4) > span.enjeu-n « 04 » — 1.32:1 (minimum 3:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/la-sophrologie` — section#pour-qui > div.conteneur > div.tete-section > p.surtitre « POUR QUI » — 4.45:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/qui-suis-je` — section#approche > div.conteneur > div.tete-section > p.surtitre:nth-of-type(1) « MON APPROCHE » — 4.45:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **contraste insuffisant** — `/qui-suis-je` — section#cabinet > div.conteneur.cabinet-qui-grille > div.cabinet-qui-texte > p.surtitre:nth-of-type(1) « MON CABINET » — 4.45:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **contraste insuffisant** — `/tarifs-rendez-vous` — section#tarifs > div.conteneur.tarifs-grille > div:nth-of-type(1) > p.surtitre « TOUS LES TARIFS » — 4.45:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/tarifs-rendez-vous` — section#tarifs > div.conteneur.tarifs-grille > div.conditions:nth-of-type(2) > p.surtitre « BON À SAVOIR » — 4.45:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/tarifs-rendez-vous` — section#contact > div.conteneur.contact-grille > div.contact-infos > p.surtitre:nth-of-type(1) « CONTACT » — 4.45:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### accessibilité (axe) : color-contrast (5)

- **accessibilité (axe) : color-contrast** — `/` — #commencer > .conteneur > .tete-section > .surtitre ; .cabinet-texte > .surtitre — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal, 390×844 normal)_
- **accessibilité (axe) : color-contrast** — `/entreprises` — li:nth-child(1) > .enjeu-n ; li:nth-child(2) > .enjeu-n ; li:nth-child(3) > .enjeu-n — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/la-sophrologie` — #pour-qui > .conteneur > .tete-section > .surtitre — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/qui-suis-je` — #approche > .conteneur > .tete-section > .surtitre ; .cabinet-qui-texte > .surtitre — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/tarifs-rendez-vous` — .tarifs-grille > div:nth-child(1) > .surtitre ; .conditions > .surtitre ; .contact-infos > .surtitre — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### premier écran : titre hors de l’écran (1)

- **premier écran : titre hors de l’écran** — `/la-sophrologie` — section#debut > div.conteneur.ouv-sophro-contenu > h1.ouv-sophro-titre « La science de l’esprit harmonieux » — haut 214 px, bas 283 px, zone 65–490 px _(320×568 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/la-sophrologie` — section#debut > div.conteneur.ouv-sophro-contenu > p.info-cle.ouv:nth-of-type(5) « Adultes, adolescents, enfants dès 6 ans · au cabin » _(320×568 sansJs)_

### contraste sur image (1)

- **contraste sur image** — `/la-sophrologie` — section#debut > div.conteneur.ouv-sophro-contenu > p.ouv-sophro-texte.masque-ecran-tres-bas:nth-of-type(3) « Créée en 1960 par le neuropsychiatre Alfonso Cayce » — 3.49:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_

### élément recouvert (1)

- **élément recouvert** — `/tarifs-rendez-vous` — section#debut > div.conteneur.ouv-rdv-grille > div.ouv-rdv-texte > h1 « Une heure pour vous » — par div.conteneur.ouv-rdv-grille > div.ouv-rdv-texte > div.prix-geant > strong.ouv « 60 € » _(390×844 normal, 1366×768 normal)_

### section sans effet au défilement (1)

- **section sans effet au défilement** — `/la-sophrologie` — section#debut.ouv-sophro — ses effets (etymologie) ne bougent pas, ou sont cachés à cette taille _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `entreprises.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `tarifs-rendez-vous.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### grille : objet d’ouverture hors du premier écran (1)

- **grille : objet d’ouverture hors du premier écran** — `/la-sophrologie` — 534 × 50 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(1366×768)_

### texte de contenu sous 13 px (ordinateur) (23)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.surtitre.hero-sur:nth-of-type(1) « SOPHROLOGUE CERTIFIÉE RNCP · AMIENS SUD ET À DISTA » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#besoins > div.conteneur > div.tete-section > p.surtitre « CE QUI PEUT VOUS AMENER » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#citation > figure.media.citation-fond:nth-of-type(1) > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#approche > div.conteneur.principes-grille > div.principes-tete > p.surtitre:nth-of-type(1) « MON APPROCHE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#cabinet > div.cabinet-scene:nth-of-type(1) > figure.media.cabinet-fond:nth-of-type(1) > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/entreprises` — section#debut > figure.media.ouv-entreprise-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/entreprises` — section#debut > div.conteneur.ouv-entreprise-contenu > div.ouv-entreprise-carte > p.surtitre.ouv:nth-of-type(1) « SOPHROLOGIE EN ENTREPRISE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/la-sophrologie` — section#debut > figure.media.ouv-sophro-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/la-sophrologie` — section#debut > div.conteneur.ouv-sophro-contenu > p.surtitre.ouv:nth-of-type(1) « LA SOPHROLOGIE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/la-sophrologie` — section#techniques > div.conteneur > div.tete-section > p.surtitre « COMMENT ÇA MARCHE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/la-sophrologie` — ul.techniques-grille > li.technique:nth-of-type(1) > figure.media.technique-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/la-sophrologie` — ul.techniques-grille > li.technique:nth-of-type(2) > figure.media.technique-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/la-sophrologie` — ul.techniques-grille > li.technique:nth-of-type(3) > figure.media.technique-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/la-sophrologie` — div.conteneur.faq-grille > div.faq-tete:nth-of-type(1) > figure.media.faq-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/qui-suis-je` — section#debut > div.ouv-qui-bandeau.conteneur-large:nth-of-type(2) > figure.media.bandeau:nth-of-type(1) > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/qui-suis-je` — section#parcours > div.conteneur.parcours-grille > div.tete-section:nth-of-type(1) > p.surtitre « MON PARCOURS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/qui-suis-je` — section#approche > div.conteneur > div.tete-section > p.surtitre:nth-of-type(1) « MON APPROCHE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/qui-suis-je` — section#formation > div.conteneur.formation-grille > div:nth-of-type(1) > p.surtitre « MA FORMATION » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/tarifs-rendez-vous` — section#debut > div.conteneur.ouv-rdv-grille > div.ouv-rdv-texte > p.surtitre.ouv:nth-of-type(1) « TARIFS ET RENDEZ-VOUS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/tarifs-rendez-vous` — section#debut > div.conteneur.ouv-rdv-grille > figure.media.ouv-rdv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/tarifs-rendez-vous` — section#tarifs > div.conteneur.tarifs-grille > div:nth-of-type(1) > p.surtitre « TOUS LES TARIFS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/tarifs-rendez-vous` — section#tarifs > div.conteneur.tarifs-grille > div.conditions:nth-of-type(2) > p.surtitre « BON À SAVOIR » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (17)

- **section sans visuel** — `/` — section#besoins « CE QUI PEUT VOUS AMENER Pour le quotidien comme po » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#commencer « COMMENCER Quatre façons de commencer Un appel déco » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#tarifs « TARIFS Des tarifs clairs Séance individuelle adult » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#appel « Un premier appel, offert Pour faire connaissance,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#approche « MON APPROCHE Quatre principes, une même onde Je vo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/entreprises` — section#enjeux « VOS ENJEUX Quatre enjeux, une pratique 01 Réduire  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/entreprises` — section#formats « FORMATS Trois façons de travailler ensemble Accomp » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/entreprises` — section#devis « DEVIS Votre demande, en trois étapes Un devis pers » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/entreprises` — section#appel « Parlons de votre équipe Un devis personnalisé par  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/la-sophrologie` — section#pour-qui « POUR QUI À chaque âge, sa séance Adultes Stress, a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/la-sophrologie` — section#domaines « POUR QUOI Ce que l’on peut travailler ensemble 1 R » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/la-sophrologie` — section#appel « Un premier appel, offert Pour faire connaissance,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/qui-suis-je` — section#parcours « MON PARCOURS Un chemin vers plus de sens Une vingt » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/qui-suis-je` — section#approche « MON APPROCHE Un accompagnement sur mesure Je cerne » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/qui-suis-je` — section#appel « Un premier appel, offert Pour faire connaissance,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/tarifs-rendez-vous` — section#tarifs « TOUS LES TARIFS Séances et ateliers Séance individ » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/tarifs-rendez-vous` — section#reserver « RÉSERVER Trois temps pour commencer Appelez, c’est » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### photo moyenne affichée en très grand (1)

- **photo moyenne affichée en très grand** — `/` — div.conteneur.pascale-grille > figure.media.pascale-media > picture > img « Bois flotté posé contre un mur clair, dans la lumi » — bois-flotte (3/5, 47 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_

### effet qui ne bouge pas au défilement (2)

- **effet qui ne bouge pas au défilement** — `/la-sophrologie` — p.racines — etymologie : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/tarifs-rendez-vous` — svg — trace : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 4 étape(s) notée(s), 36 min de travail pour 75 min de budget, 15 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films » 10 min pour 5 prévues.
- Audit rapide : étapes lourdes sur /, /entreprises, /la-sophrologie, /qui-suis-je, /tarifs-rendez-vous.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2532 ms depuis le premier octet
- Ouverture /entreprises (1366×768) : 2902 ms depuis le premier octet
- Ouverture /la-sophrologie (1366×768) : 2528 ms depuis le premier octet
- Ouverture /qui-suis-je (1366×768) : 2610 ms depuis le premier octet
- Ouverture /tarifs-rendez-vous (1366×768) : 2895 ms depuis le premier octet
- film de l'ouverture /tarifs-rendez-vous 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2526 ms depuis le premier octet
- Ouverture /entreprises (390×844) : 2890 ms depuis le premier octet
- Ouverture /la-sophrologie (390×844) : 2524 ms depuis le premier octet
- Ouverture /qui-suis-je (390×844) : 2583 ms depuis le premier octet
- Ouverture /tarifs-rendez-vous (390×844) : 2899 ms depuis le premier octet
- Bords de l’écran : 378 images d’intro, 19 de voile et 111 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /entreprises : aucune section épinglée ou plein écran.
- Tient dans l'écran /la-sophrologie : aucune section épinglée ou plein écran.
- Tient dans l'écran /qui-suis-je : aucune section épinglée ou plein écran.
- Tient dans l'écran /tarifs-rendez-vous : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 379, tâche la plus longue 50 ms
- Fluidité /entreprises 1366×768 (molette) : 0 % d'images lentes sur 225, tâche la plus longue 0 ms
- Fluidité /la-sophrologie 1366×768 (molette) : 0 % d'images lentes sur 298, tâche la plus longue 0 ms
- Fluidité /qui-suis-je 1366×768 (molette) : 0 % d'images lentes sur 237, tâche la plus longue 0 ms
- Fluidité /tarifs-rendez-vous 1366×768 (molette) : 0 % d'images lentes sur 227, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1433, tâche la plus longue 0 ms
- Fluidité /entreprises 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /la-sophrologie 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /qui-suis-je 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /tarifs-rendez-vous 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Vitesse / : 0.51 s de calcul au chargement (téléphone ralenti).
- Vitesse /entreprises : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /la-sophrologie : 0.43 s de calcul au chargement (téléphone ralenti).
- Vitesse /qui-suis-je : 0.45 s de calcul au chargement (téléphone ralenti).
- Vitesse /tarifs-rendez-vous : 0.36 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,mouvement
```
