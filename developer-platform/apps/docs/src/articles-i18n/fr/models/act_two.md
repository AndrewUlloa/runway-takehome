---
outdated: true
title: Act-Two
summary: Anime un personnage avec les mouvements d’une personne filmée dans votre vidéo.
type: model
makes: video
added: 2025-07-21
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `act_two`
Prix: 0,05 $ par seconde
Créé par: Runway
```

::playground

## Ce qu’il fait {#what-it-does}

- [Transpose un jeu d’acteur](/guides/video#move-a-character-with-your-own-acting) sur un personnage dans une image ou une vidéo.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Personnage | Une image ou une vidéo |
| Jeu d’acteur | Une vidéo d’une personne |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |
| Taille de la vidéo | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Tailles | `1280:720`, `720:1280`, `960:960`, `1104:832`, `832:1104`, `1584:672` |

## Prix {#price}

| | |
| --- | --- |
| N’importe quelle taille | 5 crédits par seconde, soit 0,05 $ |
| Exemple | Une vidéo de dix secondes utilise 50 crédits, soit 0,50 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Runway. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

::sample character-performance
