---
title: Ad Localization
summary: La recette Ad Localization adapte une image publicitaire existante à une langue cible : elle conserve la création visuelle et la mise en page tout en adaptant le message affiché.
type: recipe
updated: 2026-12-30
related:
  - /recipes/marketing-stock-image: des images de stock fidèles à la marque
  - /recipes/product-campaign-image: des visuels de campagne à partir d’une photo de produit
---

```facts
Coût: 0,21 $
Résultat: Une image
Vous envoyez: Une publicité en image
Version: `2026-06`
```

::playground

La recette **Ad Localization** adapte une image publicitaire existante à une langue cible. Fournissez une publicité de référence et un code `targetLanguage` : la recette renvoie une version localisée qui conserve la création visuelle et la mise en page tout en adaptant le texte affiché.

## Comment ça marche {#how-it-works}

Fournissez la `referenceImage` de la publicité à localiser et un code `targetLanguage` de type ISO (par exemple `ja` pour le japonais ou `es` pour l’espagnol). La recette renvoie une tâche à attendre pour obtenir l’image localisée.

## Entrées {#inputs}

| Entrée | Obligatoire | Description |
| - | - | - |
| `version` | Oui | Version du workflow. Utilisez une version datée comme `2026-06` pour figer le comportement, ou `unsafe-latest` pour suivre la dernière version stable. |
| `referenceImage` | Oui | Image publicitaire de référence à localiser, sous la forme `{ uri }`. |
| `targetLanguage` | Oui | Code de la langue cible, par exemple `ja`, `es`, `zh`, `zh-Hant`, `fr`, `de`, `ko`, `pt`, `ar` et d’autres pris en charge par la recette. |

`uri` accepte une URL HTTPS, une URI de téléversement Runway ou une [URI de données](/assets/inputs#images).

## Exemple {#example}

::sample ad-localization

Les exemples SDK attendent le résultat final. Avec cURL, interrogez `GET /v1/tasks/{id}` pour obtenir l’état et l’URL de l’image : consultez [Utiliser l’API](/guides/using-the-api).

## Conseils pour de meilleurs résultats {#tips-for-best-results}

* Utilisez une publicité source en haute résolution, avec un texte lisible.
* Choisissez la `targetLanguage` correspondant au marché visé. Les codes sont de type ISO (par exemple `ja`, et non `Japanese`).
* Les publicités à la typographie nette et bien contrastée se localisent mieux que les mises en page très stylisées.
* Consultez les [consignes pour les médias de référence](/recipes/reference-media) pour préparer vos images.

## Référence {#reference}

- [Référence de l’API Ad Localization](/api/ad-localization) : consultez les schémas complets de requête et de réponse dans l’explorateur interactif.
