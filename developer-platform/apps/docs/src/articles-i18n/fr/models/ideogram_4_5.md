---
title: Ideogram 4.5
summary: Génération d’images avec typographie et mise en page lisibles, guidée par 5 références maximum, avec édition précise ou par masque.
type: model
makes: image
added: 2026-10-12
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `ideogram_4_5`
Prix: À partir de 0,01 $ par image
Créé par: Ideogram
```

::playground

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 10 000 caractères |
| Images de référence | Jusqu’à 5 |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `1280:720`, `720:1280`, `1152:864`, `864:1152`, `1248:832`, `832:1248`, `1120:896`, `896:1120`, `1440:720`, `720:1440`, `1024:576`, `576:1024`, `1408:704`, `704:1408` |
| 2K | `2048:2048`, `2560:1440`, `1440:2560`, `2304:1728`, `1728:2304`, `2496:1664`, `1664:2496`, `2240:1792`, `1792:2240`, `2880:1440`, `1440:2880` |
| Choisie pour vous | `auto` |
| Images par requête | De 1 à 8 |

## Prix {#price}

| | |
| --- | --- |
| Qualité très faible | 1 crédit par image, soit 0,01 $ |
| Faible | 4 crédits par image, soit 0,04 $ |
| Moyenne | 8 crédits par image, soit 0,08 $ |
| Élevée | 25 crédits par image, soit 0,25 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Ideogram. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--ideogram_4_5
