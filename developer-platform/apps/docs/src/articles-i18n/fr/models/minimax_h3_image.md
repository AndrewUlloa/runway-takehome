---
outdated: true
title: MiniMax H3 Image
summary: Des images jusqu’en 4K, avec 16 références au maximum.
type: model
makes: image
added: 2026-11-20
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `minimax_h3_image`
Prix: À partir de 0,03 $ par image
Créé par: MiniMax
```

::playground

## Ce qu’il fait {#what-it-does}

- [Des images](/guides/image) à partir d’un prompt, avec ou sans références.

Le prix augmente avec le nombre de références. Dans le prompt, appelez-les image 1, image 2, etc.

Chaque référence doit avoir au moins 128 pixels de chaque côté. Réglez `highspeed` sur `true` pour un résultat plus rapide.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 32 000 caractères |
| Images de référence | Jusqu’à 16 |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `1152:928`, `928:1152`, `1184:896`, `896:1184`, `1248:832`, `832:1248`, `1376:768`, `768:1376`, `1440:736`, `736:1440`, `1568:672`, `672:1568`, `1760:576`, `576:1760` |
| 2K | `2048:2048`, `2304:1824`, `1824:2304`, `2368:1760`, `1760:2368`, `2496:1664`, `1664:2496`, `2720:1536`, `1536:2720`, `2912:1440`, `1440:2912`, `3136:1344`, `1344:3136`, `3552:1184`, `1184:3552` |
| 4K | `4096:4096`, `4576:3648`, `3648:4576`, `4736:3552`, `3552:4736`, `5024:3360`, `3360:5024`, `5472:3072`, `3072:5472`, `5792:2912`, `2912:5792`, `6272:2688`, `2688:6272`, `7104:2368`, `2368:7104` |
| Choisie pour vous | `auto_1k`, `auto_2k`, `auto_4k` |
| Images par requête | 1 à 10 |

## Prix {#price}

| | |
| --- | --- |
| 1K | 3 à 14 crédits par image |
| 2K | 3 à 15 crédits par image |
| 4K | 7 à 18 crédits par image |
| Avec highspeed | 4 à 18 crédits par image, ou 14 à 27 en 4K |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | MiniMax. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--minimax_h3_image
