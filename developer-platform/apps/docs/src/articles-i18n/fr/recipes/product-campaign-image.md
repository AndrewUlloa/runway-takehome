---
outdated: true
title: Product Campaign Image
summary: Transformez une photo de produit et un court brief en quatre images de campagne.
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: Préparer votre photo
  - /recipes/product-ad: Créer une vidéo du produit
  - /recipes/marketing-stock-image: Créer des images sans produit
---

```facts
Coût: 1,44 $
Résultat: Quatre images
Vous envoyez: Une photo et un brief
Version: `2026-06`
```

::playground

## Ce que vous obtenez {#what-you-get}

Quatre images en 1080p dans le style que vous décrivez. Votre produit reste le même dans chacune, il ne vous reste qu’à choisir la meilleure.

## Choisir vos entrées {#choose-your-inputs}

```fields
image | object | required | Une photo du produit à garder dans chaque image.
prompt | string | required | Le style, la mise en scène et l’ambiance, en 3 500 caractères au plus.
version | string | required | `2026-06` ou `unsafe-latest`.
```

## Lancer la recette {#run-it}

::sample product-campaign-image

## Obtenir un meilleur résultat {#get-a-better-result}

- Utilisez une photo nette, sur un fond uni.
- Précisez un style, les vêtements ou les accessoires, et une ambiance. « Joli et moderne » ne donne pas grand-chose à la recette.

## Ce que cela coûte {#what-it-costs}

Chaque image coûte 36 crédits, et un appel en crée toujours quatre. Cela fait 144 crédits, soit 1,44 $.
