---
outdated: true
title: GPT Image 2.6 Sunburst
summary: Des images jusqu’en 4K, et aussi des GIF et des SVG.
type: model
makes: image
added: 2026-11-05
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `gpt_image_2_6_sunburst`
Prix: À partir de 0,02 $ par image
Créé par: OpenAI
```

::playground

## Ce qu’il fait {#what-it-does}

- [Des images](/guides/image) à partir d’un prompt, avec ou sans références.
- Un fond transparent, avec `background` réglé sur `transparent`.
- Un GIF animé de 2 à 16 images, ou un SVG.

Les images carrées coûtent le plus cher et les images larges le moins cher. Les GIF et les SVG n’acceptent pas d’images de référence. L’effort de réflexion du modèle ne change pas le prix.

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
| Fichiers | PNG, JPEG, WebP, GIF, SVG |

## Prix {#price}

| | |
| --- | --- |
| Qualité faible | 2 à 9 crédits par image |
| Moyenne | 3 à 16 crédits par image |
| Élevée | 4 à 19 crédits par image |
| Chaque référence | 1 crédit |
| GIF | 2 à 12 crédits, selon la qualité et le nombre d’images |
| SVG | 50 crédits de plus |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | OpenAI. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | OpenAI a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--gpt_image_2_6_sunburst
