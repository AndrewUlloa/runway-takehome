---
outdated: true
title: Seedream 5.0 Flash
summary: Des images à petit prix, en 1K et en 2K.
type: model
makes: image
added: 2026-10-15
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `seedream5_flash`
Prix: 0,02 $ par image
Créé par: ByteDance
```

::playground

## Ce qu’il fait {#what-it-does}

- [Des images](/guides/image) à partir d’un prompt, avec ou sans références.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 4 000 caractères |
| Images de référence | Jusqu’à 10 |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `1184:896`, `896:1184`, `1376:768`, `768:1376`, `1248:832`, `832:1248`, `1568:672` |
| 2K | `2048:2048`, `2304:1728`, `1728:2304`, `2848:1600`, `1600:2848`, `2496:1664`, `1664:2496`, `3136:1344` |
| Choisie pour vous | `auto_1k`, `auto_2k` |
| Images par requête | 1 à 4 |
| Fichiers | PNG, JPEG |

## Prix {#price}

| | |
| --- | --- |
| N’importe quelle taille | 2 crédits par image, soit 0,02 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | ByteDance. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | ByteDance a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--seedream5_flash
