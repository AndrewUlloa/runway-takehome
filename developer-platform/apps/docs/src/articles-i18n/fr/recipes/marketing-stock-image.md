---
outdated: true
title: Marketing Stock Image
summary: Décrivez une campagne et obtenez jusqu’à quatre images, avec votre logo comme guide si vous en avez un.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-campaign-image: Garder un vrai produit dans l’image
  - /guides/image: Choisir le modèle vous-même
  - /guides/pricing: Comparer le prix des images à l’unité
---

```facts
Coût: À partir de 0,09 $
Résultat: De 1 à 4 images
Vous envoyez: Un brief
Version: `2026-06`
```

::playground

## Ce que vous obtenez {#what-you-get}

Des images finies pour une page, une publicité ou une publication. Vous en obtenez quatre en haute qualité, sauf demande contraire.

## Choisir vos entrées {#choose-your-inputs}

```fields
prompt | string | required | Qui et quoi montrer, où l’image sera diffusée et l’ambiance, en 3 500 caractères au plus.
version | string | required | `2026-06` ou `unsafe-latest`.
referenceImage | object | optional | Votre logo, pour guider le style.
outputCount | integer | optional | De 1 à 4 images. La valeur est 4 si vous l’omettez.
quality | string | optional | `low`, `medium` ou `high`. La valeur est `high` si vous l’omettez.
```

## Lancer la recette {#run-it}

::sample marketing-stock-image

## Essayer des idées à moindre coût {#try-ideas-for-less}

Demandez une image à la fois en qualité inférieure, jusqu’à ce que le brief vous convienne. Relancez ensuite en `high`.

::sample stock-image-single

## Obtenir un meilleur résultat {#get-a-better-result}

- Dites où ira le texte, par exemple « espace vide à gauche ».
- Précisez le public et le canal, pas seulement le sujet.

## Ce que cela coûte {#what-it-costs}

Chaque appel coûte 8 crédits, plus un prix par image.

| Qualité | Par image | Une image | Quatre images | Temps pour une |
| --- | --- | --- | --- | --- |
| `low` | 1 crédit | 0,09 $ | 0,12 $ | Environ 45 secondes |
| `medium` | 5 crédits | 0,13 $ | 0,28 $ | Environ 75 secondes |
| `high` | 20 crédits | 0,28 $ | 0,88 $ | Environ 3 minutes |

Plus il y a d’images, plus c’est long, car la recette les crée une par une.
