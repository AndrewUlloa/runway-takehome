---
outdated: true
title: Seedream 5.5
summary: Crée et retouche des images, avec un fond transparent si besoin.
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
ID du modèle: `seedream5.5`
Prix: À partir de 0,02 $ par image
Créé par: ByteDance
```

::playground

## Ce qu’il fait {#what-it-does}

- [Des images](/guides/image) à partir d’un prompt, avec ou sans références.
- Un fond transparent, avec `background` réglé sur `transparent`. Il faut du PNG.

Dans le prompt, appelez les références Figure 1, Figure 2, etc. L’API cite aussi des tailles 4K, mais leur prix n’est pas publié.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 4 000 caractères |
| Images de référence | Jusqu’à 10 |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `1152:864`, `864:1152`, `1424:800`, `800:1424`, `1248:832`, `832:1248`, `1568:672` |
| 1,5K | `1536:1536`, `1792:1344`, `1344:1792`, `2048:1152`, `1152:2048`, `1872:1248`, `1248:1872`, `2352:1008` |
| 2K | `2048:2048`, `2368:1776`, `1776:2368`, `2816:1584`, `1584:2816`, `2496:1664`, `1664:2496`, `3136:1344`, `3264:2448`, `2448:3264`, `3504:2336`, `2336:3504`, `4368:1872` |
| 4K | `2880:2880`, `3840:2160`, `2160:3840` |
| Choisie pour vous | `auto_1k`, `auto_1.5k`, `auto_2k`, `auto_4k` |
| Images par requête | 1 à 4 |
| Fichiers | PNG, JPEG |

## Prix {#price}

| | |
| --- | --- |
| 1K et 1,5K | 2 crédits par image, soit 0,02 $ |
| 2K | 4 crédits par image, soit 0,04 $ |
| Chaque référence | 0,8 crédit pour chaque image créée |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | ByteDance. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | ByteDance a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--seedream5.5
