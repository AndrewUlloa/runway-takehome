---
outdated: true
title: Kling 4.0 Flash
summary: Un Kling 4.0 plus rapide, en 720p, de 3 à 20 secondes.
type: model
makes: video
added: 2026-11-05
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `kling_4_flash`
Prix: À partir de 0,094 $ par seconde
Durée: 3 à 20 secondes
Créé par: Kling
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première image.
- Vidéo vers vidéo, pour modifier une vidéo ou la suivre.

Le son est toujours activé. Les vidéos d’entrée comptent pour 20 secondes au maximum au total.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 26 000 caractères |
| Première et dernière image | Une image, comme première image |
| Images de référence | Jusqu’à 10 |
| Vidéos de référence | Jusqu’à 5 |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |
| Taille de la vidéo | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| À partir d’un texte | `1280:720`, `720:1280`, `960:960`, `1464:628`, `auto_720p`, `940:940`, `1460:624` |
| À partir d’une image | `auto_720p` |
| À partir d’une vidéo | `1280:720`, `720:1280`, `960:960`, `1464:628`, `auto_720p`, `940:940`, `1460:624` |

## Prix {#price}

| | |
| --- | --- |
| 720p | 9,4 crédits par seconde, soit 0,094 $. Vous payez au moins 29 crédits. |
| Avec une vidéo d’entrée | 6,3 crédits par seconde, plus 6,3 par seconde d’entrée ou de sortie, selon la plus longue |
| Exemple | Une vidéo de cinq secondes utilise 47 crédits, soit 0,47 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Kling. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--kling_4_flash

### À partir d’une image {#from-an-image}

::sample image-to-video--kling_4_flash

### À partir d’une vidéo {#from-a-video}

::sample video-to-video--kling_4_flash
