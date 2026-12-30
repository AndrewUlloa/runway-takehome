---
outdated: true
title: MiniMax H3 Max
summary: Des vidéos à petit prix avec du son, de 5 à 15 secondes.
type: model
makes: video
added: 2026-09-03
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `h3_max`
Prix: À partir de 0,05 $ par seconde
Durée: 5 à 15 secondes
Créé par: MiniMax
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première ou dernière image.

La vidéo garde le format de votre image. Les images doivent avoir au moins 256 pixels de chaque côté.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 6 000 caractères |
| Première et dernière image | Une première image, une dernière image ou les deux |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Résolution | `480p`, `768p` |

## Prix {#price}

| | |
| --- | --- |
| 480p | 5 crédits par seconde, soit 0,05 $ |
| 768p | 8 crédits par seconde, soit 0,08 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | MiniMax. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--h3_max

### À partir d’une image {#from-an-image}

::sample image-to-video--h3_max
