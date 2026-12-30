---
outdated: true
title: GPT Image 2
summary: Crée et retouche des images jusqu’en 4K.
type: model
makes: image
added: 2026-04-23
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `gpt_image_2`
Prix: À partir de 0,01 $ par image
Créé par: OpenAI
```

::playground

## Ce qu’il fait {#what-it-does}

- [Des images](/guides/image) à partir d’un prompt, avec ou sans références.

La qualité est `high` si vous ne la changez pas. Avec `ratio` réglé sur `auto`, le prix est celui de la 4K.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 32 000 caractères |
| Images de référence | Jusqu’à 16 |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| 1K | `2048:880`, `1920:1088`, `1920:1280`, `1920:1440`, `1920:1536`, `1920:1920`, `1536:1920`, `1440:1920`, `1280:1920`, `1088:1920` |
| 2K | `2912:1248`, `2560:1440`, `2560:1712`, `2560:1920`, `2560:2048`, `2560:2560`, `2048:2560`, `1920:2560`, `1712:2560`, `1440:2560` |
| 4K | `3840:1648`, `3840:2160`, `3504:2336`, `3264:2448`, `3200:2560`, `2880:2880`, `2560:3200`, `2448:3264`, `2336:3504`, `2160:3840` |
| Choisie pour vous | `auto` |
| Images par requête | 1 à 10 |

## Prix {#price}

| | |
| --- | --- |
| Qualité faible | 1 crédit par image, ou 2 en 4K |
| Moyenne | 5 crédits par image, ou 11 en 4K |
| Élevée | 20 crédits par image, ou 41 en 4K |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | OpenAI. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | OpenAI a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--gpt_image_2
