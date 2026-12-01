# Maquette — Pascale Dumont, sophrologue (Amiens)

Maquette de refonte de https://www.pascaledumontsophrologue.fr, direction « Les gouttes » : les cinq gouttes de son logo
(lin, sable, magenta, sarcelle, taupe) donnent la palette et l'idée du site ; Instrument Serif pour les titres, Figtree pour le texte.

Adresse de la maquette : https://pascale-dumont-maquette.vercel.app

## Pages

| Page | Adresse | Contenu |
|---|---|---|
| Accueil | `/` | Portrait dans une goutte, domaines, quatre façons de commencer, citation sur l'eau, quatre principes, Pascale, cabinet, tarifs et avis, appel final |
| Qui suis-je | `/qui-suis-je` | Parcours en frise, approche, formation et déontologie, cabinet |
| La sophrologie | `/la-sophrologie` | Sôs · Phren · Logos, trois outils, pour qui, domaines, questions |
| Entreprises | `/entreprises` | Quatre enjeux, trois formats, demande de devis en trois étapes (simulée) |
| Tarifs & rendez-vous | `/tarifs-rendez-vous` | Tous les tarifs, conditions, réserver en trois temps, formulaire de contact (simulé), plan indicatif |
| 404 | `/404` | Page introuvable |

Pages du site actuel non reprises en v1 (disponibles en v2) : Blog (4 articles), pages séparées Mon approche, Mon cabinet, Ma formation, Rôle et moyens, Pour les particuliers (leur contenu est regroupé dans Qui suis-je et La sophrologie), Contact séparé (regroupé dans Tarifs & rendez-vous).

## Fiche : ce que la cliente doit fournir

- **Mentions légales** : à compléter (nom, statut d'entrepreneur individuel, SIRET, adresse, contact, directeur de la publication).
- **Hébergeur** : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse vérifiée le 1er décembre 2026 dans les documents juridiques de Vercel).
- **Politique de confidentialité** : à compléter (formulaires de contact et de devis : données collectées, durée de conservation, droits).
- **Médiateur de la consommation** : CNP Médiation consommation (indiqué sur sa fiche Resalib), à confirmer.
- **Assurance responsabilité civile professionnelle** : à compléter si elle souhaite l'afficher.
- **Crédits des illustrations générées** : les 13 images du dossier `assets/images/grok/` sont générées par IA ; la mention « Illustration générée » est affichée sur chacune et **doit rester sur le site final**.

### Retiré ou remplacé faute d'information

- **Horaires** : aucun horaire publié (site et Resalib) : aucun « ouvert maintenant », seulement « Uniquement sur rendez-vous » (Accueil, Qui suis-je, Tarifs & rendez-vous).
- **Accès** (stationnement, transports, étage, accessibilité) : absent, remplacé par le lien « Itinéraire » (Accueil, Qui suis-je, Tarifs & rendez-vous).
- **Durée et nombre de séances d'un accompagnement** : non publiés ; la FAQ dit « construit sur mesure » (La sophrologie).
- **Tarifs entreprises** : sur devis uniquement (Entreprises).
- **Avis** : seul l'avis d'Aline Regnier (Google, cité sur son site) est repris mot pour mot, avec la note 5/5 sur 47 avis relevée sur Resalib en décembre 2026 (à mettre à jour).
- **Photos** : les photos de banque d'images (Pexels) du site actuel ne sont pas reprises ; une photo de Pascale en séance ou du cabinet sous un autre angle serait bienvenue.

### Points relevés sur le site actuel

- L'article « Crises d'angoisse : les comprendre et les enrayer grâce à la sophrologie » promet un résultat ; les allégations thérapeutiques sont interdites (DGCCRF) : à reformuler avant de le reprendre.
- « Téléconsultation » remplacé par « séance à distance » (vocabulaire médical à éviter).
- Deux écoles citées (Institut de Formation à la Sophrologie, Académie de Sophrologie) : la maquette présente la première pour le diplôme et la seconde pour les spécialisations, à confirmer.
- Resalib affiche une fourchette de 15 à 55 € alors que la séance adulte est à 60 €.
- L'hypnose (Resalib, 2024) n'apparaît pas sur le site : non reprise, à ajouter si elle le souhaite.

## À retirer à la mise en ligne définitive

- `noindex` : balise robots dans `source/gabarits/commun.mjs` et en-tête `X-Robots-Tag` dans `vercel.json`.
- Formulaires simulés (contact et devis) : à brancher sur un vrai envoi.
- Mentions « à compléter » du pied de page et des formulaires : à remplacer par les vraies pages.
- La note Resalib (47 avis) : à tenir à jour.

À garder : la mention « Illustration générée » sur les images créées par IA.

## Travailler sur la maquette

- Textes : `donnees/textes/fr.json` et `donnees/*.json` ; pages : `source/pages/*.mjs` ; style : `assets/css/site.css` ; effets : `assets/js/site.js`.
- Régénérer les pages : `node outils/generer.mjs` (ne jamais modifier les `.html` à la main).
- Images : `plan-images.json`, puis le pipeline de la bibliothèque des maquettes (`produire.mjs`, `partage.mjs`).
- Audit : `node _audit/audit.mjs` (standard), `--complet` pour la version finale.
