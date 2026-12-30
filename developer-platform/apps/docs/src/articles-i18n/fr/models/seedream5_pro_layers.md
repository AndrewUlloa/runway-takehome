---
title: Seedream 5 Pro Layers
summary: Séparez une image source en une image de base et des calques transparents modifiables.
type: model
makes: image
added: 2026-11-10
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `seedream5_pro_layers`
Prix: À partir de 0,03 $ par image
Créé par: ByteDance
```

::playground

## Seedream 5 Pro Layers {#seedream-5-pro-layers}

Seedream 5 Pro Layers (`seedream5_pro_layers`) sépare une image source en une image de base et des calques transparents modifiables. Envoyez une image à `POST /v1/text_to_image` ; `promptText` est facultatif et peut décrire comment découper l’image. Le prompt par défaut demande au modèle de la découper automatiquement.

`resolution` accepte `auto` (par défaut), `1k`, `1.5k` ou `2k`. `optimizePromptMode` accepte `standard` (par défaut) ou `fast`. `outputFormat` fixe le format de l’image de base, `png` (par défaut) ou `jpeg` ; les calques séparés sont toujours des PNG transparents. La requête renvoie une seule décomposition, quelle que soit la résolution.

::sample seedream-pro-layers

Quand la tâche réussit, `output` contient les URL des images et `layers` décrit les calques séparés. L’`uri` de chaque calque correspond à l’URL de sortie au même index. Les détails d’un calque peuvent inclure un `name`, un `zIndex` (ordre d’empilement) et une `boundingBox` en coordonnées absolues et normalisées. Consultez les [exigences des images d’entrée](/assets/inputs#seedream-layers-inputs) et les [tarifs](/guides/pricing#seedream-5-pro-layers).

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 4 000 caractères. Facultatif. |
| Images | Une seule, obligatoire |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Résolution | `auto`, `1k`, `1.5k`, `2k` |
| Fichiers | PNG, JPEG |

## Prix {#price}

| | |
| --- | --- |
| 1K et 1,5K | 3 crédits par calque |
| 2K et automatique | 5 crédits par calque |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | ByteDance. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | ByteDance a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--seedream5_pro_layers
