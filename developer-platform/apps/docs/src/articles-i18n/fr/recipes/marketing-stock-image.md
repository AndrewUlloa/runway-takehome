---
title: Marketing Stock Image
summary: La recette Marketing Stock Image génère des images de stock marketing soignées et fidèles à votre marque, à partir d’un brief textuel et d’un logo facultatif. Vous contrôlez le nombre d’images et l’équilibre entre qualité et latence.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-campaign-image: des visuels de campagne centrés sur le produit
  - /recipes/product-ad: des vidéos de produits
---

```facts
Coût: À partir de 0,09 $
Résultat: De 1 à 4 images
Vous envoyez: Un brief
Version: `2026-06`
```

::playground

La recette **Marketing Stock Image** génère des images de stock marketing soignées à partir d’un brief textuel. Décrivez le sujet, le public, le canal et l’ambiance, avec éventuellement un logo pour guider le style : elle renvoie des visuels prêts pour vos campagnes, sans séance photo.

## Comment ça marche {#how-it-works}

Décrivez l’image souhaitée dans `prompt` et, si vous le voulez, fournissez un logo dans `referenceImage` pour orienter le résultat. La recette génère une ou plusieurs images finies et renvoie une tâche à attendre pour obtenir le résultat.

Par défaut, la recette renvoie **4** images en qualité **`high`**. Utilisez `outputCount` pour demander moins de variantes (de 1 à 4) et `quality` (`low`, `medium` ou `high`) pour arbitrer entre rapidité, coût et fidélité.

## Entrées {#inputs}

| Entrée | Obligatoire | Description |
| - | - | - |
| `version` | Oui | Version du workflow. Utilisez une version datée comme `2026-06` pour figer le comportement, ou `unsafe-latest` pour suivre la dernière version stable. |
| `prompt` | Oui | Brief de l’image marketing. Décrivez le sujet, le public, le canal, l’ambiance, le décor et les contraintes éventuelles (3500 caractères maximum). |
| `referenceImage` | Non | Logo de marque facultatif pour guider le résultat, sous la forme `{ uri }`. |
| `outputCount` | Non | Nombre d’images à générer, de `1` à `4`. `4` par défaut. Chaque image supplémentaire ajoute des crédits selon la `quality` choisie ; le traitement du prompt a un coût fixe par appel. |
| `quality` | Non | Qualité de génération : `low`, `medium` ou `high`. `high` par défaut. Les valeurs basses sont plus rapides et moins chères : consultez la [latence attendue](#expected-latency) ci-dessous. |

`uri` accepte une URL HTTPS, une URI de téléversement Runway ou une [URI de données](/assets/inputs#images).

## Latence attendue {#expected-latency}

Avec `outputCount` défini sur `1`, voici les durées totales habituelles d’une tâche :

| `quality` | Durée habituelle |
| - | - |
| `low` | Environ 40 à 45 secondes |
| `medium` | Environ 65 à 75 secondes |
| `high` | Environ 3 minutes |

Ces durées varient selon la complexité du prompt et la charge du système. Un `outputCount` plus élevé allonge la tâche, car la recette génère chaque image séparément.

## Exemple {#example}

::sample marketing-stock-image

Les exemples SDK attendent le résultat final. Avec cURL, interrogez `GET /v1/tasks/{id}` pour obtenir l’état et les URL des images : consultez [Utiliser l’API](/guides/using-the-api).

## Exemple avec une seule image {#single-image-example}

Si une seule option vous suffit, ou pour une génération plus rapide et moins chère, définissez `outputCount` sur `1` et choisissez une `quality` inférieure :

::sample stock-image-single

## Conseils pour de meilleurs résultats {#tips-for-best-results}

* Soyez précis dans le brief : indiquez le sujet, le public, le canal, l’ambiance et le décor, ainsi que vos besoins de composition, comme un espace pour le texte.
* Fournissez un logo dans `referenceImage` si le résultat doit s’accorder à votre marque.
* Omettez `outputCount` et `quality` pour obtenir les quatre variantes haute qualité par défaut ; réduisez l’un ou l’autre pour itérer plus vite ou dépenser moins par appel.
* Générez quelques variantes et faites votre sélection, comme dans une banque d’images.
* Pour en savoir plus, consultez les [consignes pour les médias de référence](/recipes/reference-media).

## Référence {#reference}

- [Référence de l’API Marketing Stock Image](/api/marketing-stock-image) : consultez les schémas complets de requête et de réponse dans l’explorateur interactif.
