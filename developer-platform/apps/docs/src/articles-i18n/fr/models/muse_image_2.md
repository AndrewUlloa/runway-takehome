---
title: Muse Image 2
summary: Génération et édition d’images avec 10 images de référence maximum, 11 formats ou un cadrage automatique, et une sortie PNG, JPEG ou WebP.
type: model
makes: image
added: 2026-12-16
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `muse_image_2`
Prix: 0,01 $ par image
Créé par: Meta
```

::playground

## Muse Image 2 {#muse-image-2}

Muse Image 2 de Meta (`muse_image_2`) génère des images avec [texte vers image](/api/text-to-image). `promptText` est obligatoire et accepte jusqu’à 32 000 caractères. Ajoutez jusqu’à 10 `referenceImages` pour éditer ou combiner des images, avec des valeurs `tag` uniques et facultatives à citer sous la forme `@tag` dans le prompt.

`ratio` est obligatoire. Réglez-le sur `auto` pour un cadrage choisi d’après le prompt, ou sur l’une de ces tailles en pixels :

| Format d’image | `ratio` |
| - | - |
| 21:9 | `2464:1056` |
| 16:9 | `2048:1152` |
| 3:2 | `1920:1280` |
| 4:3 | `1792:1344` |
| 5:4 | `1760:1408` |
| 1:1 | `1600:1600` |
| 4:5 | `1408:1760` |
| 3:4 | `1344:1792` |
| 2:3 | `1280:1920` |
| 9:16 | `1152:2048` |
| 9:21 | `1056:2464` |

`outputCount` accepte de 1 à 10 images, 1 par défaut. `outputFormat` accepte `png`, la valeur par défaut, `jpeg` ou `webp`. Consultez les [exigences des images de référence](/assets/inputs#muse-image-2-inputs) et les [tarifs](/guides/pricing#image-generation-pricing).

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 32 000 caractères |
| Images de référence | Jusqu’à 10 |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Tailles | `2464:1056`, `2048:1152`, `1920:1280`, `1792:1344`, `1760:1408`, `1600:1600`, `1408:1760`, `1344:1792`, `1280:1920`, `1152:2048`, `1056:2464` |
| Choisie pour vous | `auto` |
| Images par requête | De 1 à 10 |
| Fichiers | WebP, PNG, JPEG |

## Prix {#price}

| | |
| --- | --- |
| N’importe quelle taille | 1 crédit par image, soit 0,01 $ |
| Références | Sans supplément |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Meta. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--muse_image_2
