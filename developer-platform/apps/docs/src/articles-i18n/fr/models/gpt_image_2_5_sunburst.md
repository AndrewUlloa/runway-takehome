---
outdated: true
title: GPT Image 2.5 Sunburst
summary: Le modèle d’image d’OpenAI, avec cinq niveaux de qualité.
type: model
makes: image
added: 2026-09-08
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `gpt_image_2_5_sunburst`
Prix: À partir de 0,01 $ par image
Créé par: OpenAI
```

::playground

## Ce qu’il fait {#what-it-does}

- [Des images](/guides/image) à partir d’un prompt, avec ou sans références.
- Un fond transparent, avec `background` réglé sur `transparent`.

La qualité est `high` si vous ne la changez pas. Les images carrées coûtent le plus cher et les images larges le moins cher.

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
| Qualité faible | 1 à 3 crédits par image |
| Moyenne | 1 à 5 crédits par image |
| Élevée | 4 à 19 crédits par image |
| Très élevée | 6 à 34 crédits par image |
| Maximale | 12 à 75 crédits par image |
| Chaque référence | 1 crédit pour chaque image créée |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | OpenAI. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | OpenAI a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--gpt_image_2_5_sunburst
