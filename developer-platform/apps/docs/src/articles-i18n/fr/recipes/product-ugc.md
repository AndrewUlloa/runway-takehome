---
title: Product UGC
summary: La recette Product UGC génère des vidéos promotionnelles de style UGC à partir d’une image de référence d’un créateur et d’une autre du produit qu’il présente.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-ad: des vidéos de produits sans créateur
  - /recipes/multi-shot-video: Multi-Shot Video
---

```facts
Coût: À partir de 1,92 $
Résultat: Une vidéo verticale
Vous envoyez: Deux photos
Version: `2026-06`
```

::playground

La recette **Product UGC** génère des vidéos promotionnelles verticales dans le style des contenus d’utilisateurs. Fournissez une image de référence du créateur à l’écran et une autre du produit : vous obtenez un clip authentique, prêt pour les réseaux sociaux, où le créateur présente le produit.

## Comment ça marche {#how-it-works}

Envoyez une image du personnage (la personne qui présente) et une image du produit, avec éventuellement `productInfo` et `userConcept` pour orienter le script et le ton. La recette génère une vidéo de style UGC, à l’esthétique décontractée et caméra à la main, efficace sur les réseaux sociaux. Elle renvoie une tâche à attendre pour obtenir le résultat final.

## Entrées {#inputs}

| Entrée | Obligatoire | Description |
| - | - | - |
| `version` | Oui | Version du workflow. Utilisez une version datée comme `2026-06` pour figer le comportement, ou `unsafe-latest` pour suivre la dernière version stable. |
| `characterImage` | Oui | Image du créateur à l’écran, sous la forme `{ uri }`. Le format (largeur / hauteur) doit être compris entre 0,4 et 4. |
| `productImage` | Oui | Image du produit présenté, sous la forme `{ uri }`. Le format (largeur / hauteur) doit être compris entre 0,4 et 4. |
| `productInfo` | Non | Détails du produit et brief créatif : ce qu’est le produit, ses principaux atouts et tout ce que le script doit mentionner (2500 caractères maximum). |
| `userConcept` | Non | Direction créative : ton, registre de voix, message précis ou script de dialogue complet (3500 caractères maximum). |
| `duration` | Non | Durée de la sortie en secondes (de 4 à 15). 15 par défaut. |
| `ratio` | Non | Format de sortie : `720:1280` ou `1080:1920`. |
| `audio` | Non | Indique s’il faut générer de l’audio. `true` par défaut. |

`uri` accepte une URL HTTPS, une URI de téléversement Runway ou une [URI de données](/assets/inputs#images).

## Exemple {#example}

::sample product-ugc

Les exemples SDK attendent le résultat final. Avec cURL, interrogez `GET /v1/tasks/{id}` pour obtenir l’état et l’URL de la vidéo : consultez [Utiliser l’API](/guides/using-the-api).

## Conseils pour de meilleurs résultats {#tips-for-best-results}

* Utilisez une image nette et bien éclairée du créateur, le visage visible et dégagé.
* Fournissez une image nette du produit pour qu’il soit bien reconnaissable lorsque le créateur le présente.
* Utilisez `userConcept` pour définir le ton, ou fournissez un script complet si vous avez un message précis.
* Assurez-vous d’avoir les droits et le consentement nécessaires pour utiliser l’image d’une personne comme référence.
* Pour en savoir plus, consultez les [consignes pour les médias de référence](/recipes/reference-media).

## Référence {#reference}

- [Référence de l’API Product UGC](/api/product-ugc) : consultez les schémas complets de requête et de réponse dans l’explorateur interactif.
