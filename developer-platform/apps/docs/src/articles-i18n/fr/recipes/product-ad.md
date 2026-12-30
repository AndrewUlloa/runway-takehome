---
outdated: true
title: Product Ad
summary: Transformez des photos d’un produit en publicité vidéo de 4 à 15 secondes.
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: Préparer vos photos
  - /recipes/product-campaign-image: Des images fixes du même produit
  - /recipes/product-ugc: Une personne présente le produit
---

```facts
Coût: À partir de 2,00 $
Résultat: Une vidéo
Vous envoyez: De 1 à 10 photos
Version: `2026-07`
```

::playground

## Ce que vous obtenez {#what-you-get}

Une courte vidéo dont votre produit est le sujet. La recette étudie les photos, prévoit les plans et les filme.

::result Image provisoire, non créée avec cette recette

## Choisir vos entrées {#choose-your-inputs}

```fields
productImages | array | required | De une à dix photos du produit. La première est la plus importante.
version | string | required | `2026-07`, `2026-06` ou `unsafe-latest`.
styleImages | array | optional | Jusqu’à quatre images qui montrent la lumière, les couleurs et l’ambiance voulues.
productInfo | string | optional | Ce qu’est le produit, en 2 500 caractères au plus.
userConcept | string | optional | La scène, la caméra et l’histoire, en 3 500 caractères au plus.
ratio | string | optional | 720p : `1280:720`, `720:1280`, `960:960` ou `834:1112`. 1080p : `1920:1080`, `1080:1920`, `1440:1440` ou `1248:1664`.
duration | integer | optional | De 4 à 15 secondes. La valeur est 10 si vous l’omettez.
audio | boolean | optional | Ajoute le son. Il est désactivé si vous l’omettez.
```

## Lancer la recette {#run-it}

::sample product-ad

## Obtenir un meilleur résultat {#get-a-better-result}

- Envoyez des photos de face, de dos et de profil, pour que le produit soit fidèle sous tous les angles.
- Laissez les photos montrer le produit. Utilisez `userConcept` pour la scène qui l’entoure.

## Ce que cela coûte {#what-it-costs}

| Taille | 4 premières secondes | Par seconde ensuite | 10 secondes |
| --- | --- | --- | --- |
| 720p | 200 crédits | 36 crédits | 416 crédits, soit 4,16 $ |
| 1080p | 216 crédits | 40 crédits | 456 crédits, soit 4,56 $ |
