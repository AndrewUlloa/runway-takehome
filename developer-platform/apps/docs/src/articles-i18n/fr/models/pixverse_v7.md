---
outdated: true
title: PixVerse V7
summary: Des vidéos jusqu’à 60 secondes, avec du son si vous le souhaitez.
type: model
makes: video
added: 2026-12-15
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `pixverse_v7`
Prix: À partir de 0,036 $ par seconde
Durée: 3 à 60 secondes
Créé par: PixVerse
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première image.
- Vidéo vers vidéo, pour modifier une vidéo ou la suivre.

Dans le prompt, nommez les références `@Image1`, `@Video1` et `@Audio1`, ou par leur `tag`. Le prompt peut faire 2 048 octets.

À partir d’une image, la vidéo garde le format de l’image : n’envoyez pas `ratio`. L’audio de référence doit accompagner au moins une image ou une vidéo.

Chaque clip de référence dure de 3 à 30 secondes, et 30 au total pour chaque type.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 2 048 octets |
| Première et dernière image | Une image, comme première image |
| Images de référence | Jusqu’à 30 |
| Vidéos de référence | Jusqu’à 5, y compris celle que vous modifiez |
| Audio de référence | Jusqu’à 5 clips |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |
| Taille des vidéos et de l’audio | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Résolution | `480p`, `720p`, `1080p`, `2k` |
| Formats | `16:9`, `4:3`, `3:2`, `21:9`, `1:1`, `9:16`, `3:4`, `2:3` |
| Choisie pour vous | `auto` |

## Prix {#price}

| | |
| --- | --- |
| 480p | 3,552 crédits par seconde, soit 0,03552 $ |
| 720p | 7,104 crédits par seconde, soit 0,07104 $ |
| 1080p | 14,208 crédits par seconde, soit 0,14208 $ |
| 2K | 26,64 crédits par seconde, soit 0,2664 $ |
| Vidéo d’entrée | Le même prix pour chacune de ses secondes |
| Exemple | Une vidéo 720p de cinq secondes utilise 36 crédits, soit 0,36 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | PixVerse. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--pixverse_v7

### À partir d’une image {#from-an-image}

::sample image-to-video--pixverse_v7

### À partir d’une vidéo {#from-a-video}

::sample video-to-video--pixverse_v7
