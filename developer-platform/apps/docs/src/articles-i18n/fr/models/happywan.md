---
outdated: true
title: HappyWan
summary: Des vidéos avec du son, de 2 à 45 secondes, avec 50 images au maximum.
type: model
makes: video
added: 2026-12-07
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `happywan`
Prix: À partir de 0,05 $ par seconde
Durée: 2 à 45 secondes
Créé par: Alibaba
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première ou dernière image.
- Vidéo vers vidéo, pour modifier une vidéo ou la suivre.
- Modifiez une vidéo ou prolongez-la, avec `mode` réglé sur `edit` ou `extend`.

Pour `edit` et `extend`, utilisez un `ratio` automatique. `edit` suit la durée de votre vidéo : n’envoyez donc pas `duration`.

Chaque clip de référence dure de 2 à 45 secondes, et 45 au total. L’entrée et la sortie ne peuvent pas dépasser 90 secondes ensemble.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 25 000 caractères |
| Première et dernière image | Une première image, une dernière image ou les deux |
| Images de référence | Jusqu’à 50 |
| Vidéos de référence | Jusqu’à 10, y compris celle que vous modifiez |
| Audio de référence | Jusqu’à 10 clips |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |
| Taille des vidéos et de l’audio | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| 480p | `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854` |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| Choisie pour vous | `auto_480p`, `auto_720p`, `auto_1080p` |

## Prix {#price}

| | |
| --- | --- |
| 480p | 5 crédits par seconde, soit 0,05 $ |
| 720p | 10 crédits par seconde, soit 0,10 $ |
| 1080p | 20 crédits par seconde, soit 0,20 $ |
| Vidéo d’entrée | Le même prix pour chacune de ses secondes |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Alibaba. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--happywan

### À partir d’une image {#from-an-image}

::sample image-to-video--happywan

### À partir d’une vidéo {#from-a-video}

::sample video-to-video--happywan
