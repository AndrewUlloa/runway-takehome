---
outdated: true
title: HappyHorse 1.0
summary: Des vidéos avec du son, de 3 à 15 secondes.
type: model
makes: video
added: 2026-05-29
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `happyhorse_1_0`
Prix: À partir de 0,15 $ par seconde
Durée: 3 à 15 secondes
Créé par: Alibaba
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première image.

À partir d’une image, la vidéo garde le format de l’image.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 2 500 caractères |
| Première et dernière image | Une image, comme première image |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Résolution | `720p`, `1080p` |
| 720p | `1280:720`, `720:1280`, `960:960`, `1108:832`, `832:1108` |
| 1080p | `1920:1080`, `1080:1920`, `1440:1440`, `1662:1248`, `1248:1662` |

## Prix {#price}

| | |
| --- | --- |
| 720p | 15 crédits par seconde, soit 0,15 $ |
| 1080p | 30 crédits par seconde, soit 0,30 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Alibaba. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--happyhorse_1_0

### À partir d’une image {#from-an-image}

::sample image-to-video--happyhorse_1_0
