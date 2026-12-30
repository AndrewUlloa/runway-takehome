---
outdated: true
title: MiniMax H3
summary: Des vidéos qui suivent des images, des clips et du son.
type: model
makes: video
added: 2026-08-05
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `hailuo3`
Prix: À partir de 0,10 $ par seconde
Durée: 5 à 15 secondes
Créé par: MiniMax
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première ou dernière image.
- Vidéo vers vidéo, pour modifier une vidéo ou la suivre.

Vous ne pouvez pas combiner une première ou une dernière image avec d’autres images de référence. L’audio de référence exige des images de référence.

`ratio` peut valoir `adaptive` seulement quand vous envoyez une image ou une vidéo.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 6 000 caractères |
| Première et dernière image | Une première image, une dernière image ou les deux |
| Images de référence | Jusqu’à 9 |
| Vidéos de référence | Jusqu’à 3, y compris celle que vous modifiez |
| Audio de référence | Jusqu’à 3 clips |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |
| Taille des vidéos et de l’audio | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Résolution | `768p`, `2k` |
| Formats | `21:9`, `16:9`, `4:3`, `1:1`, `3:4`, `9:16` |
| Choisie pour vous | `adaptive` |

## Prix {#price}

| | |
| --- | --- |
| 768p | 10 crédits par seconde, soit 0,10 $ |
| 2K | 15 crédits par seconde, soit 0,15 $ |
| Chaque image | 2 crédits |
| Vidéo d’entrée | Le même prix pour chacune de ses secondes, jusqu’à 15 secondes |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | MiniMax. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--hailuo3

### À partir d’une image {#from-an-image}

::sample image-to-video--hailuo3

### À partir d’une vidéo {#from-a-video}

::sample video-to-video--hailuo3
