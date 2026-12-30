---
title: Product Campaign Image
summary: La recette Product Campaign Image génère quatre visuels de campagne de mode à partir d’une image de produit et d’un brief de style : des visuels phares prêts à diffuser.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-ad: l’équivalent en vidéo
  - /recipes/marketing-stock-image: des images de stock pour la marque
---

```facts
Coût: 1,44 $
Résultat: Quatre images
Vous envoyez: Une photo et un brief
Version: `2026-06`
```

::playground

La recette **Product Campaign Image** génère quatre visuels de campagne de mode à partir d’une seule image de produit et d’un brief de style. Elle crée des visuels phares soignés, en préservant votre produit sur chaque image, pour vos pages d’accueil, vos publicités et vos réseaux sociaux.

## Comment ça marche {#how-it-works}

Fournissez une image du produit à préserver dans toute la campagne et un `prompt` décrivant la direction créative. La recette génère quatre visuels fidèles à votre marque et renvoie une tâche à attendre pour obtenir le résultat.

## Entrées {#inputs}

| Entrée | Obligatoire | Description |
| - | - | - |
| `version` | Oui | Version du workflow. Utilisez une version datée comme `2026-06` pour figer le comportement, ou `unsafe-latest` pour suivre la dernière version stable. |
| `image` | Oui | Image du produit à préserver dans toute la campagne, sous la forme `{ uri }`. |
| `prompt` | Oui | Brief de style et de création pour la campagne, par exemple « High-key fashion editorial, gorpcore-meets-blokecore-meets-Y2K » (3500 caractères maximum). |

`uri` accepte une URL HTTPS, une URI de téléversement Runway ou une [URI de données](/assets/inputs#images).

## Exemple {#example}

::sample product-campaign-image

Les exemples SDK attendent le résultat final. Avec cURL, interrogez `GET /v1/tasks/{id}` pour obtenir l’état et les URL des images : consultez [Utiliser l’API](/guides/using-the-api).

## Conseils pour de meilleurs résultats {#tips-for-best-results}

* Utilisez une photo en haute résolution où le produit se détache nettement du fond.
* Soyez précis dans le brief : nommez l’esthétique, le stylisme et l’ambiance que la campagne doit transmettre.
* Générez une série et faites votre sélection : la recette renvoie quatre variantes au choix.
* Pour en savoir plus, consultez les [consignes pour les médias de référence](/recipes/reference-media).

## Référence {#reference}

- [Référence de l’API Product Campaign Image](/api/product-campaign-image) : consultez les schémas complets de requête et de réponse dans l’explorateur interactif.
