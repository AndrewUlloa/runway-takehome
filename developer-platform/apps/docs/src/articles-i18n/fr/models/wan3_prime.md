---
outdated: true
title: WAN 3.0 Prime
summary: Un WAN 3.0 plus rapide.
type: model
makes: video
added: 2026-08-28
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `wan3_prime`
Prix: À partir de 0,068 $ par seconde
Durée: 2 à 30 secondes
Créé par: Alibaba
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première ou dernière image.

Les clips de référence durent moins de 15 secondes au total. Vous ne pouvez pas combiner une première ou une dernière image avec des références.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 20 000 caractères |
| Première et dernière image | Une première image, une dernière image ou les deux |
| Images de référence | Jusqu’à 10 |
| Vidéos de référence | Jusqu’à 5 |
| Audio de référence | Jusqu’à 5 clips |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |
| Taille des vidéos et de l’audio | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| 480p | `832:480`, `720:544`, `624:624`, `544:720`, `480:832` |
| 720p | `1280:720`, `1104:832`, `960:960`, `832:1104`, `720:1280` |
| 1080p | `1920:1080`, `1648:1248`, `1440:1440`, `1248:1648`, `1080:1920` |
| Choisie pour vous | `auto_480p`, `auto_720p`, `auto_1080p` |

## Prix {#price}

| | |
| --- | --- |
| 480p | 6,8 crédits par seconde, soit 0,068 $ |
| 720p | 14 crédits par seconde, soit 0,14 $ |
| 1080p | 28 crédits par seconde, soit 0,28 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Alibaba. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--wan3_prime

### À partir d’une image {#from-an-image}

::sample image-to-video--wan3_prime
