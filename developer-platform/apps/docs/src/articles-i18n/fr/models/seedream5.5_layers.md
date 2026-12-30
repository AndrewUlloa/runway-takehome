---
title: Seedream 5.5 Layers
summary: Séparez une image source en une image de base et des calques transparents modifiables.
type: model
makes: image
added: 2026-11-12
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `seedream5.5_layers`
Prix: À partir de 0,02 $ par image
Créé par: ByteDance
```

::playground

## Seedream 5.5 Layers {#seedream-5-5-layers}

Seedream 5.5 Layers (`seedream5.5_layers`) sépare une image source en une image de base et des calques transparents modifiables, comme [Seedream 5 Pro Layers](/models/seedream5_pro_layers). Envoyez une image à `POST /v1/text_to_image` ; `promptText` est facultatif et peut décrire les éléments à séparer.

`resolution` accepte `auto` (par défaut), `1k`, `1.5k` ou `2k`. `outputFormat` fixe le format de l’image de base, `png` (par défaut) ou `jpeg` ; les calques séparés sont toujours des PNG transparents. `maxImages` fixe le nombre maximal d’images renvoyées, image de base comprise, de 2 à 100 (30 par défaut). `optimizePromptMode` n’est pas pris en charge.

::sample seedream-layers

La tâche terminée a les mêmes champs `output` et `layers` que Seedream 5 Pro Layers. Chaque image renvoyée est facturée : un `maxImages` plus bas réduit donc les crédits nécessaires pour lancer la tâche. Consultez les [exigences des images d’entrée](/assets/inputs#seedream-layers-inputs) et les [tarifs](/guides/pricing#seedream-5-5-layers).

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
| 1K et 1,5K | 2 crédits par calque |
| 2K et automatique | 4 crédits par calque |
| Votre image | 0,8 crédit |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | ByteDance. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | ByteDance a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--seedream5.5_layers
