---
outdated: true
title: Product Swap
summary: Remplacez le produit d’une vidéo en gardant ses mouvements de caméra, sa lumière et sa scène.
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: Choisir une vidéo qui s’y prête
  - /recipes/product-ad: Partir de photos plutôt que d’une vidéo
  - /assets/inputs: Types et tailles de fichiers
---

```facts
Coût: À partir de 2,12 $
Résultat: Une vidéo
Vous envoyez: Une vidéo et des photos
Version: `2026-06`
```

::playground

## Ce que vous obtenez {#what-you-get}

La même vidéo, avec votre produit. Une bonne publicité peut ainsi servir à tout un catalogue.

## Choisir vos entrées {#choose-your-inputs}

```fields
referenceVideo | object | required | La vidéo à modifier, d’une durée de 1,8 à 15 secondes.
originalProductImage | object | required | Une photo du produit actuellement dans la vidéo.
newProductImages | array | required | De une à dix photos du nouveau produit. Indiquez pour chaque `view` la valeur `front`, `side` ou `back`. Omettez `view` pour une planche unique avec tous les angles.
version | string | required | `2026-06` ou `unsafe-latest`.
duration | integer | optional | De 4 à 15 secondes. La valeur est 10 si vous l’omettez.
resolution | string | optional | `720p` ou `1080p`. La valeur est `720p` si vous l’omettez.
audio | boolean | optional | Ajoute le son. Il est activé si vous l’omettez.
```

## Lancer la recette {#run-it}

::sample product-swap

## Obtenir un meilleur résultat {#get-a-better-result}

- Échangez des produits semblables. Une gourde peut en remplacer une autre, mais pas une brosse à cheveux une bouteille dans laquelle quelqu’un boit.
- Envoyez toutes les faces du nouveau produit que la vidéo montre.
- Choisissez une vidéo où le produit reste bien visible.

## Ce que cela coûte {#what-it-costs}

| Taille | 4 premières secondes | Par seconde ensuite | 10 secondes |
| --- | --- | --- | --- |
| 720p | 212 crédits | 36 crédits | 428 crédits, soit 4,28 $ |
| 1080p | 228 crédits | 40 crédits | 468 crédits, soit 4,68 $ |
