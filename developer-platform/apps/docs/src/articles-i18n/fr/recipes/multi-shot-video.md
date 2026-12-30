---
outdated: true
title: Multi-Shot Video
summary: Créez une vidéo qui passe d’un plan à l’autre, à partir d’une histoire ou de votre propre liste de plans.
type: recipe
updated: 2026-12-30
related:
  - /guides/video: Créer une vidéo en un seul plan
  - /recipes/product-ad: Créer une publicité à partir de photos de produit
  - /workflows: Construire des pipelines plus longs
---

```facts
Coût: 0,13 $ ou 0,17 $ par seconde
Résultat: Une vidéo
Vous envoyez: Une histoire ou une liste de plans
Version: `2026-06`
```

::playground

## Ce que vous obtenez {#what-you-get}

Une vidéo de 5, 10 ou 15 secondes avec plusieurs plans. `mode` décide qui les prévoit.

| | |
| --- | --- |
| `auto` | Vous écrivez l’histoire. La recette la découpe en plans. |
| `custom` | Vous écrivez de trois à cinq plans. La recette affine chacun d’eux et garde votre ordre. |

## Choisir vos entrées {#choose-your-inputs}

```fields
mode | string | required | `auto` ou `custom`.
version | string | required | `2026-06` ou `unsafe-latest`.
prompt | string | optional | L’histoire, en 2 500 caractères au plus. `auto` en a besoin.
shots | array | optional | De trois à cinq plans, dont `custom` a besoin. Chacun a un `prompt` de 3 à 512 caractères et une `duration`.
firstFrame | object | optional | Une image pour commencer la vidéo.
ratio | string | optional | 720p : `1280:720`, `720:1280` ou `960:960`. 1080p : `1920:1080`, `1080:1920` ou `1440:1440`. La valeur est `1280:720` si vous l’omettez.
duration | integer | optional | `5`, `10` ou `15` secondes. La valeur est 10 si vous l’omettez.
audio | boolean | optional | Ajoute le son. Il est activé si vous l’omettez.
```

## Lancer à partir d’une histoire {#run-it-from-a-story}

::sample multi-shot-video

## Lancer à partir de vos propres plans {#run-it-from-your-own-shots}

La somme des durées des plans doit être égale à `duration`.

::sample multi-shot-custom

## Obtenir un meilleur résultat {#get-a-better-result}

- Gardez une seule idée par plan.
- Décrivez le produit ou le style avec les mêmes mots dans chaque plan, pour qu’ils s’accordent.

## Ce que cela coûte {#what-it-costs}

| Taille | Par seconde | 10 secondes |
| --- | --- | --- |
| 720p | 13 crédits | 130 crédits, soit 1,30 $ |
| 1080p | 17 crédits | 170 crédits, soit 1,70 $ |
