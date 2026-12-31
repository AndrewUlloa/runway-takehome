---
title: Multi-Shot Video
summary: La recette Multi-Shot Video génère des vidéos en plusieurs plans, avec le workflow multi-plans de Runway, pour raconter des histoires de produits et de marques plus riches.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-ad: Product Ad
  - /recipes/product-swap: Product Swap
---

```facts
Coût: 0,13 $ ou 0,17 $ par seconde
Résultat: Une vidéo
Vous envoyez: Une histoire ou une liste de plans
Version: `2026-06`
```

::playground

La recette **Multi-Shot Video** génère des vidéos composées de plusieurs plans, d’une scène à l’autre, avec le workflow multi-plans de Runway. Utilisez-la lorsqu’une seule prise continue ne suffit pas : récits de produits, films de marque et séquences qui demandent variété et rythme.

## Comment ça marche {#how-it-works}

Choisissez un mode. En mode **auto**, vous fournissez un seul prompt narratif, que la recette découpe en plans. En mode **custom**, vous fournissez votre propre liste de 3 à 5 plans, que la recette peaufine et assemble. Dans les deux cas, elle renvoie une tâche à attendre pour obtenir le résultat final.

## Entrées {#inputs}

| Entrée | Obligatoire | Description |
| - | - | - |
| `mode` | Oui | `auto` découpe un prompt narratif en plans ; `custom` peaufine la liste de plans que vous fournissez. |
| `version` | Oui | Version du workflow. Utilisez une version datée comme `2026-06` pour figer le comportement, ou `unsafe-latest` pour suivre la dernière version stable. |
| `prompt` | auto uniquement | Prompt narratif à découper en plans (2500 caractères maximum). |
| `shots` | custom uniquement | Liste ordonnée de 3 à 5 plans, chacun avec un `prompt` (de 3 à 512 caractères) et une `duration` en secondes. La somme des durées doit être égale à `duration`. |
| `firstFrame` | Non | Image facultative utilisée comme première image de la vidéo, sous la forme `{ uri }`. |
| `ratio` | Non | Dimensions de sortie. Les formats 720p (`1280:720`, `720:1280`, `960:960`) utilisent le palier standard ; les formats 1080p (`1920:1080`, `1080:1920`, `1440:1440`), le palier pro. `1280:720` par défaut. |
| `duration` | Non | Durée totale de la sortie en secondes : `5`, `10` ou `15`. 10 par défaut. |
| `audio` | Non | Indique s’il faut générer de l’audio. `true` par défaut. |

## Exemple {#example}

Le mode auto découpe un seul prompt narratif en plans :

::sample multi-shot-video

Le mode custom peaufine et assemble la liste de plans que vous fournissez. La somme des durées doit être égale à `duration` :

::sample multi-shot-custom

Les exemples SDK attendent le résultat final. Avec cURL, interrogez `GET /v1/tasks/{id}` pour obtenir l’état et l’URL de la vidéo : consultez [Utiliser l’API](/guides/using-the-api).

## Conseils pour de meilleurs résultats {#tips-for-best-results}

* Exprimez une seule idée claire par plan, et concentrez chaque prompt sur une seule scène.
* En mode custom, placez les plans dans l’ordre voulu : la recette le respecte.
* En mode custom, vérifiez que la somme des `duration` de chaque plan est égale à la `duration` totale.
* Reprenez les mêmes termes pour le produit ou le style d’un plan à l’autre, pour une bonne cohérence visuelle.
* Pour en savoir plus, consultez les [consignes pour les médias de référence](/recipes/reference-media).

## Référence {#reference}

- [Référence de l’API Multi-Shot Video](/api/multi-shot-video) : consultez les schémas complets de requête et de réponse dans l’explorateur interactif.
