---
outdated: true
title: Krea Image 3
summary: Des images 2K stylisées, avec 7 références au maximum.
type: model
makes: image
added: 2026-12-17
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `krea_image_3`
Prix: 0,06 $ par image
Créé par: Krea
```

::playground

## Ce qu’il fait {#what-it-does}

- [Des images](/guides/image) à partir d’un prompt, avec ou sans références.

Réglez `thinkingMode` sur `high` pour les prompts plus difficiles. Le prix ne change pas.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 5 000 caractères |
| Images de référence | Jusqu’à 7 |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Tailles | `2048:2048`, `1824:2288`, `1776:2368`, `1680:2512`, `1536:2736`, `2288:1824`, `2368:1776`, `2512:1680`, `2736:1536`, `3136:1344` |
| Choisie pour vous | `auto` |

## Prix {#price}

| | |
| --- | --- |
| N’importe quelle taille | 6 crédits par image, soit 0,06 $ |
| Références | Sans supplément |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Krea. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--krea_image_3
