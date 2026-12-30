---
outdated: true
title: Kling O3 Standard
summary: Des vidéos 720p qui peuvent suivre des images de référence.
type: model
makes: video
added: 2026-10-13
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `klingO3_standard`
Prix: 0,13 $ par seconde
Durée: 3 à 15 secondes
Créé par: Kling
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première ou dernière image.
- Vidéo vers vidéo, pour modifier une vidéo ou la suivre.

Le son est sans supplément. Quand vous modifiez une vidéo, vous payez chaque seconde de celle que vous envoyez.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 2 500 caractères |
| Première et dernière image | Une première image, une dernière image ou les deux |
| Images de référence | Oui. Aucune limite n’est publiée. |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |
| Taille de la vidéo | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Tailles | `1280:720`, `720:1280`, `960:960` |

## Prix {#price}

| | |
| --- | --- |
| 720p | 13 crédits par seconde, soit 0,13 $ |
| Exemple | Une vidéo de cinq secondes utilise 65 crédits, soit 0,65 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Kling. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--klingO3_standard

### À partir d’une image {#from-an-image}

::sample image-to-video--klingO3_standard

### À partir d’une vidéo {#from-a-video}

::sample video-to-video--klingO3_standard
