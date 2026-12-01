# Rapport d’audit

Projet : `pascale-dumont-maquette` · 01/12/2026 20:04:34 · 18 min · 6 page(s) · audit standard

## Résumé

- Statut : **17 échec(s)**
- Passe : `20261201-184612-standard` · version ?v=2
- Échecs : **17**
- À regarder : **32**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (15), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (10), souris immobile (5), vitesse (5), captures (1)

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

### premier écran : information clé hors de l’écran (3)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.hero-info.ouv:nth-of-type(5) « Séance adulte 60 € (1 h) · au cabinet ou à distanc » _(844×390 normal)_
- **premier écran : information clé hors de l’écran** — `/entreprises` — section#debut > div.conteneur.ouv-entreprise-contenu > div.ouv-entreprise-carte > p.info-cle.ouv:nth-of-type(4) « Groupes de 15 personnes au plus · séances d’une he » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/qui-suis-je` — section#debut > div.conteneur.ouv-qui-tete:nth-of-type(1) > div.ouv-qui-pied > p.info-cle.ouv:nth-of-type(3) « Certifiée RNCP · membre de la Chambre Syndicale de » _(320×568 normal, 320×568 sansJs)_

### photo faible affichée en grand (2)

- **photo faible affichée en grand** — `/` — div.cabinet-scene:nth-of-type(1) > figure.media.cabinet-fond:nth-of-type(1) > picture > img « Le cabinet de Pascale Dumont : fauteuils, canapé c » — cabinet (3/5, faible, 40 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/` — div.cabinet-scene:nth-of-type(1) > figure.media.cabinet-fond:nth-of-type(1) > picture > img « Le cabinet de Pascale Dumont : fauteuils, canapé c » — cabinet (3/5, faible, 47 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### texte coupé (1)

- **texte coupé** — `/` — section#citation > div.eau__fond:nth-of-type(1) > figure.media.citation-fond > figcaption.mention-ia « Illustration générée » — coupé par section#citation « Illustration générée « Pour ce qui est de l’avenir » _(1366×768 sansWebgl)_

### lien profond (10)

- **lien profond** — `/ → /la-sophrologie#domaine-anxiete` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond, 390×844 lien profond)_
- **lien profond** — `/ → /la-sophrologie#domaine-stress` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /la-sophrologie#domaine-stress` — section cachée sous l'en-tête (16 px) _(390×844 lien profond)_
- **lien profond** — `/ → /la-sophrologie#domaine-fatigue` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond, 390×844 lien profond)_
- **lien profond** — `/ → /la-sophrologie#domaine-sommeil` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond, 390×844 lien profond)_
- **lien profond** — `/ → /la-sophrologie#domaine-confiance` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /la-sophrologie#domaine-phobies` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /la-sophrologie#domaine-alimentation` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /la-sophrologie#domaine-preparation` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /la-sophrologie#domaine-changements` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond)_

### fluidité (1)

- **fluidité** — `/` — 10 % d'images de plus de 50 ms, tâche la plus longue 412 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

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

### section sans visuel (15)

- **section sans visuel** — `/` — section#tarifs « TARIFS Des tarifs clairs Séance individuelle adult » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#appel « Un premier appel, offert Pour faire connaissance,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#besoins « CE QUI PEUT VOUS AMENER Qu’est-ce qui vous amène ? » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/entreprises` — section#enjeux « VOS ENJEUX Quatre enjeux, une pratique 01 Réduire  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/entreprises` — section#formats « FORMATS Trois façons de travailler ensemble 1 Acco » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/entreprises` — section#devis « DEVIS Votre demande, en trois étapes Un devis pers » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/entreprises` — section#appel « Parlons de votre équipe Un devis personnalisé par  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/la-sophrologie` — section#pour-qui « POUR QUI À chaque âge, sa séance Adultes Stress, a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/la-sophrologie` — section#domaines « POUR QUOI Ce que l’on peut travailler ensemble 1 R » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/la-sophrologie` — section#appel « Essayer une première séance Au cabinet d’Amiens Su » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/qui-suis-je` — section#parcours « MON PARCOURS Un chemin vers plus de sens Une vingt » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/qui-suis-je` — section#approche « MON APPROCHE « Je vous accueille dans la bienveill » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/qui-suis-je` — section#appel « Faisons connaissance Un premier appel, offert, pou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/tarifs-rendez-vous` — section#tarifs « TOUS LES TARIFS Séances et ateliers Séance individ » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/tarifs-rendez-vous` — section#reserver « RÉSERVER Trois temps pour commencer 1 Appelez, c’e » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (11)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#citation > div.eau__fond:nth-of-type(1) > figure.media.citation-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#cabinet > div.cabinet-scene:nth-of-type(1) > figure.media.cabinet-photo:nth-of-type(2) > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/entreprises` — section#debut > figure.media.ouv-entreprise-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/la-sophrologie` — section#debut > figure.media.ouv-sophro-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/la-sophrologie` — ul.techniques-grille > li.technique:nth-of-type(1) > figure.media.technique-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/la-sophrologie` — ul.techniques-grille > li.technique:nth-of-type(2) > figure.media.technique-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/la-sophrologie` — ul.techniques-grille > li.technique:nth-of-type(3) > figure.media.technique-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/la-sophrologie` — div.conteneur.faq-grille > div.faq-tete:nth-of-type(1) > figure.media.faq-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/qui-suis-je` — section#debut > div.ouv-qui-bandeau.conteneur-large:nth-of-type(2) > figure.media.bandeau:nth-of-type(1) > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/tarifs-rendez-vous` — section#debut > div.conteneur.ouv-rdv-grille > figure.media.ouv-rdv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=2
- Journal v2 : 0 étape(s) notée(s), 0 min de travail, 0 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /entreprises, /la-sophrologie, /qui-suis-je, /tarifs-rendez-vous.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2570 ms depuis le premier octet
- Ouverture /entreprises (1366×768) : 2889 ms depuis le premier octet
- Ouverture /la-sophrologie (1366×768) : 2491 ms depuis le premier octet
- film de l'ouverture /la-sophrologie 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /qui-suis-je (1366×768) : 2578 ms depuis le premier octet
- Ouverture /tarifs-rendez-vous (1366×768) : 2892 ms depuis le premier octet
- film de l'ouverture /tarifs-rendez-vous 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2559 ms depuis le premier octet
- Ouverture /entreprises (390×844) : 2879 ms depuis le premier octet
- Ouverture /la-sophrologie (390×844) : 2498 ms depuis le premier octet
- Ouverture /qui-suis-je (390×844) : 2565 ms depuis le premier octet
- Ouverture /tarifs-rendez-vous (390×844) : 2895 ms depuis le premier octet
- Bords de l’écran : 437 images d’intro, 19 de voile et 127 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /entreprises : aucune section épinglée ou plein écran.
- Tient dans l'écran /la-sophrologie : aucune section épinglée ou plein écran.
- Tient dans l'écran /qui-suis-je : aucune section épinglée ou plein écran.
- Tient dans l'écran /tarifs-rendez-vous : aucune section épinglée ou plein écran.
- Fluidité /entreprises 1366×768 (molette) : 0 % d'images lentes sur 231, tâche la plus longue 0 ms
- Fluidité /la-sophrologie 1366×768 (molette) : 0 % d'images lentes sur 327, tâche la plus longue 0 ms
- Fluidité /qui-suis-je 1366×768 (molette) : 0 % d'images lentes sur 239, tâche la plus longue 0 ms
- Fluidité /tarifs-rendez-vous 1366×768 (molette) : 0 % d'images lentes sur 231, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1431, tâche la plus longue 0 ms
- Fluidité /entreprises 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Fluidité /la-sophrologie 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /qui-suis-je 390×844 (doigt) : 0 % d'images lentes sur 1334, tâche la plus longue 0 ms
- Fluidité /tarifs-rendez-vous 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Vitesse / : 0.53 s de calcul au chargement (téléphone ralenti).
- Vitesse /entreprises : 0.38 s de calcul au chargement (téléphone ralenti).
- Vitesse /la-sophrologie : 0.53 s de calcul au chargement (téléphone ralenti).
- Vitesse /qui-suis-je : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /tarifs-rendez-vous : 0.43 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,parcours,fluidite
```
