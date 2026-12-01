# Rapport d’audit

Projet : `pascale-dumont-maquette` · 01/12/2026 18:08:56 · 2 min · 2 page(s) · audit complet ciblé sur /,/tarifs-rendez-vous (étapes : fichiers, mesures)

## Résumé

- Statut : **4 échec(s)**
- Passe : `20261201-170651-complet-cible-partiel` · version ?v=1
- Échecs : **4**
- À regarder : **12**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (78), balayage (2)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-161930-rapide-cible | rapide | /,/qui-suis-je,/la-sophrologie,/entreprises,/tarifs-rendez-vous,/404 | toutes | 66 | 50 | 1 | échecs |
| 20261201-163654-standard | standard | toutes | toutes | 11 | 34 | 2 | échecs |
| 20261201-165642-complet-partiel | complet | toutes | mesures, ecran | 7 | 28 | 0 | échecs |
| 20261201-165647-standard-partiel | standard | toutes | fichiers, films | 1 | 2 | 0 | échecs |
| 20261201-170401-standard-cible-partiel | standard | /tarifs-rendez-vous,/qui-suis-je | films | 0 | 0 | 0 | complet |
| **20261201-170651-complet-cible-partiel** (celle-ci) | complet | /,/tarifs-rendez-vous | fichiers, mesures | 4 | 12 | 0 | échecs |

## Échecs

### textes qui se chevauchent (4)

- **textes qui se chevauchent** — `/` — div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(1) > span.hero-ligne.ouv-ligne « Respirer, » — avec div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(2) > span.hero-ligne.ouv-ligne « se poser, » _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **textes qui se chevauchent** — `/` — div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(2) > span.hero-ligne.ouv-ligne « se poser, » — avec div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(3) > em.hero-ligne.ouv-ligne « rendre possible. » _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **textes qui se chevauchent** — `/tarifs-rendez-vous` — div.ouv-rdv-texte > h1 > span.ligne-masque > span.ouv-ligne « Une heure pour vous » — avec div.conteneur.ouv-rdv-grille > div.ouv-rdv-texte > div.prix-geant > strong.ouv « 60 € » _(844×390 normal, 768×1024 normal, 1024×768 normal, 1000×560 normal, 1280×720 normal, 1366×768 normal, +24)_
- **textes qui se chevauchent** — `/tarifs-rendez-vous` — h1 > span.ligne-masque > span.ouv-ligne > em « pour vous » — avec div.conteneur.ouv-rdv-grille > div.ouv-rdv-texte > div.prix-geant > strong.ouv « 60 € » _(768×1024 normal, 1024×768 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `entreprises.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `tarifs-rendez-vous.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (7)

- **section sans visuel** — `/` — section#besoins « CE QUI PEUT VOUS AMENER Pour le quotidien comme po » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/` — section#commencer « COMMENCER Quatre façons de commencer Un appel déco » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/` — section#approche « MON APPROCHE Quatre principes, une même onde Je vo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 320×568 sansJs, +9)_
- **section sans visuel** — `/` — section#tarifs « TARIFS Des tarifs clairs Séance individuelle adult » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/` — section#appel « Un premier appel, offert Pour faire connaissance,  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/tarifs-rendez-vous` — section#tarifs « TOUS LES TARIFS Séances et ateliers Séance individ » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/tarifs-rendez-vous` — section#reserver « RÉSERVER Trois temps pour commencer Appelez, c’est » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### texte de contenu sous 13 px (ordinateur) (3)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#citation > figure.media.citation-fond:nth-of-type(1) > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1728×1000 normal, 1440×900 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#cabinet > div.cabinet-scene:nth-of-type(1) > figure.media.cabinet-fond:nth-of-type(1) > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1728×1000 normal, 1440×900 normal, 1920×1080 normal, +15)_
- **texte de contenu sous 13 px (ordinateur)** — `/tarifs-rendez-vous` — section#debut > div.conteneur.ouv-rdv-grille > figure.media.ouv-rdv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1366×768 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, +15)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 54 min de travail pour 115 min de budget, 15 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films » 10 min pour 5 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/tarifs-rendez-vous --seulement=fichiers,mesures
```
