---
outdated: true
title: Gen-4 Turbo
summary: Le moyen le plus rapide de Runway pour animer une image.
type: model
makes: video
added: 2025-04-04
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `gen4_turbo`
Prix: 0,05 $ par seconde
Durée: 2 à 10 secondes
Créé par: Runway
```

::playground

## Ce qu’il fait {#what-it-does}

- [Image vers vidéo](/guides/video), avec votre image comme première image.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 1 000 caractères. Facultatif. |
| Première et dernière image | Une image, comme première image |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Tailles | `1280:720`, `720:1280`, `1104:832`, `832:1104`, `960:960`, `1584:672` |

## Prix {#price}

| | |
| --- | --- |
| N’importe quelle taille | 5 crédits par seconde, soit 0,05 $ |
| Exemple | Une vidéo de cinq secondes utilise 25 crédits, soit 0,25 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Runway. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

::sample image-to-video--gen4_turbo
