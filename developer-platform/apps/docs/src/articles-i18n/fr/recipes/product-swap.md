---
title: Product Swap
summary: La recette Product Swap prend une vidéo et des images de référence, et remplace le produit de la vidéo par un nouveau : réutilisez une publicité gagnante avec un autre produit.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-ad: générer une vidéo de produit à partir de zéro
  - /recipes/multi-shot-video: Multi-Shot Video
---

```facts
Coût: À partir de 2,12 $
Résultat: Une vidéo
Vous envoyez: Une vidéo et des photos
Version: `2026-06`
```

::playground

La recette **Product Swap** prend une vidéo de référence et remplace le produit présenté par un nouveau, en préservant les mouvements de caméra, l’éclairage et la composition d’origine. C’est le moyen le plus rapide de réutiliser une publicité ou un modèle éprouvé pour tout un catalogue.

## Comment ça marche {#how-it-works}

Fournissez une vidéo de référence montrant un produit en situation, une image du produit d’origine à remplacer et des images de référence du nouveau. La recette remplace le produit en préservant le mouvement, le cadrage et la scène. Elle renvoie une tâche à attendre pour obtenir le résultat final.

## Entrées {#inputs}

| Entrée | Obligatoire | Description |
| - | - | - |
| `version` | Oui | Version du workflow. Utilisez une version datée comme `2026-06` pour figer le comportement, ou `unsafe-latest` pour suivre la dernière version stable. |
| `referenceVideo` | Oui | Vidéo de référence contenant le produit à remplacer, sous la forme `{ uri }`. Sa durée doit être comprise entre 1,8 et 15 secondes. |
| `originalProductImage` | Oui | Image du produit d’origine à remplacer, sous la forme `{ uri }`. |
| `newProductImages` | Oui | D’une à dix images de référence du nouveau produit. Chacune est un `{ uri }` avec une `view` facultative : `front`, `side` ou `back`. Une planche de référence unique déjà composée est aussi acceptée (omettez `view`). |
| `duration` | Non | Durée de la sortie en secondes (de 4 à 15). 10 par défaut. |
| `resolution` | Non | Résolution de sortie : `720p` ou `1080p`. `720p` par défaut. |
| `audio` | Non | Indique s’il faut générer de l’audio. `true` par défaut. |

`uri` accepte une URL HTTPS, une URI de téléversement Runway ou une [URI de données](/assets/inputs#images).

## Exemple {#example}

::sample product-swap

Les exemples SDK attendent le résultat final. Avec cURL, interrogez `GET /v1/tasks/{id}` pour obtenir l’état et l’URL de la vidéo : consultez [Utiliser l’API](/guides/using-the-api).

## Conseils pour de meilleurs résultats {#tips-for-best-results}

* **Idéal pour des remplacements équivalents.** Product Swap fonctionne mieux lorsque le nouveau produit convient au même contexte, par exemple une gourde d’un autre style dans la même vidéo. Le résultat est moins bon si la vidéo montre une action que le nouveau produit ne permettrait pas, comme remplacer par une brosse à cheveux la gourde dans laquelle quelqu’un boit.
* **Accordez les angles de référence à la vidéo.** Si la vidéo montre le produit sous différents angles, fournissez plusieurs `newProductImages` et indiquez la `view` de chacune (`front`, `side` ou `back`) pour que le modèle représente fidèlement le produit du début à la fin.
* Choisissez une vidéo de référence où le produit est bien visible et cadré de façon constante.
* Pour un remplacement naturel, choisissez un produit de même catégorie et de forme proche de celui de la vidéo.
* Utilisez des images nettes et bien éclairées, où le produit se détache du fond.
* Pour en savoir plus, consultez les [consignes pour les médias de référence](/recipes/reference-media).

## Référence {#reference}

- [Référence de l’API Product Swap](/api/product-swap) : consultez les schémas complets de requête et de réponse dans l’explorateur interactif.
