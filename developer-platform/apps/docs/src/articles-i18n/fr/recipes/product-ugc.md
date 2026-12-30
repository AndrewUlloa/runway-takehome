---
outdated: true
title: Product UGC
summary: Créez une vidéo verticale d’une personne qui montre votre produit, dans le style d’une publication sur les réseaux sociaux.
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: Préparer des photos d’une personne
  - /policies/usage-rules: Les règles pour utiliser le visage d’une personne
  - /recipes/product-ad: Une vidéo sans présentateur
---

```facts
Coût: À partir de 1,92 $
Résultat: Une vidéo verticale
Vous envoyez: Deux photos
Version: `2026-06`
```

::playground

## Ce que vous obtenez {#what-you-get}

Un clip comme filmé à la main, où la personne de votre photo parle du produit. UGC signifie « contenu créé par les utilisateurs ».

> [!WARNING] Demandez d’abord l’accord
> N’utilisez que la photo d’une personne qui accepte d’apparaître dans votre publicité.

## Choisir vos entrées {#choose-your-inputs}

```fields
characterImage | object | required | Une photo de la personne. Sa largeur divisée par sa hauteur doit être comprise entre 0,4 et 4.
productImage | object | required | Une photo du produit, avec les mêmes limites.
version | string | required | `2026-06` ou `unsafe-latest`.
productInfo | string | optional | Ce que fait le produit et ce qu’il faut mentionner, en 2 500 caractères au plus.
userConcept | string | optional | Le ton, ou le script complet, en 3 500 caractères au plus.
duration | integer | optional | De 4 à 15 secondes. La valeur est 15 si vous l’omettez.
ratio | string | optional | `720:1280` ou `1080:1920`.
audio | boolean | optional | Ajoute le son. Il est activé si vous l’omettez.
```

## Lancer la recette {#run-it}

::sample product-ugc

## Obtenir un meilleur résultat {#get-a-better-result}

- Utilisez une photo bien éclairée où l’on voit tout le visage.
- Quand les mots comptent, écrivez le script complet dans `userConcept`.

## Ce que cela coûte {#what-it-costs}

| Taille | 4 premières secondes | Par seconde ensuite | 15 secondes |
| --- | --- | --- | --- |
| 720p | 192 crédits | 36 crédits | 588 crédits, soit 5,88 $ |
| 1080p | 208 crédits | 40 crédits | 648 crédits, soit 6,48 $ |
