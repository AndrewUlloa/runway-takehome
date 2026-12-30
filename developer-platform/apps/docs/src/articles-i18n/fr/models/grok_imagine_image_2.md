---
outdated: true
title: Grok Imagine Image 2
summary: Crée et retouche des images dans de nombreux formats.
type: model
makes: image
added: 2026-08-11
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `grok_imagine_image_2`
Prix: À partir de 0,04 $ par image
Créé par: xAI
```

::playground

## Ce qu’il fait {#what-it-does}

- [Des images](/guides/image) à partir d’un prompt, avec ou sans références.

La qualité est `medium` si vous ne la changez pas.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 2 500 caractères |
| Images de référence | Jusqu’à 3 |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `1280:720`, `720:1280`, `1152:864`, `864:1152`, `1248:832`, `832:1248`, `1248:576`, `576:1248`, `1280:576`, `576:1280`, `1408:704`, `704:1408` |
| 2K | `2048:2048`, `2816:1584`, `1584:2816`, `2368:1776`, `1776:2368`, `2496:1664`, `1664:2496`, `2912:1344`, `1344:2912`, `3200:1440`, `1440:3200`, `2912:1456`, `1456:2912` |
| Choisie pour vous | `auto_1k`, `auto_2k` |
| Images par requête | 1 à 4 |

## Prix {#price}

| | |
| --- | --- |
| Qualité faible | 4 crédits par image, ou 6 en 2K |
| Moyenne | 6 crédits par image, ou 8 en 2K |
| Chaque référence | 1 crédit |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | xAI. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--grok_imagine_image_2
