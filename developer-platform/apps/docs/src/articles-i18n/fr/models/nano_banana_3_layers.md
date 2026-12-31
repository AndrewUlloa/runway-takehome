---
title: Nano Banana 3 Layers
summary: Sépare une image source en calques PNG transparents et modifiables.
type: model
makes: image
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `nano_banana_3_layers`
Prix: 0,24 $ par image
Créé par: Google
```

::playground

## Nano Banana 3 Layers {#nano-banana-3-layers}

Nano Banana 3 Layers (`nano_banana_3_layers`) sépare une image source en calques PNG transparents et modifiables. Envoyez une image à `POST /v1/text_to_image` ; `promptText` est facultatif et peut décrire les éléments à séparer. Sans lui, le modèle choisit les calques.

::sample nano-banana-layers

Quand la tâche réussit, `output` contient une URL par calque et `layers` décrit chaque calque, avec sa `boundingBox` sur l’image source en coordonnées absolues et normalisées. L’`uri` de chaque calque correspond à l’URL de sortie au même index. Consultez les [tarifs](/guides/pricing#image-generation-pricing).

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 45 000 caractères. Facultatif. |
| Images | Une seule, obligatoire |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Prix {#price}

| | |
| --- | --- |
| N’importe quelle image | 24 crédits, quel que soit le nombre de calques |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Google. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Google a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--nano_banana_3_layers
