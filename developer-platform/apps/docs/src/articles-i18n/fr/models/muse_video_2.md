---
outdated: true
title: Muse Video 2
summary: Des vidéos 720p avec du son, de 4 à 30 secondes.
type: model
makes: video
added: 2026-12-16
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `muse_video_2`
Prix: 0,08 $ par seconde
Durée: 4 à 30 secondes
Créé par: Meta
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- Du son dans chaque vidéo. Vous ne pouvez pas le désactiver.

Dans le prompt, nommez les références `@Image1`, `@Video1` et `@Audio1`, dans l’ordre d’envoi. Vous pouvez aussi donner un `tag` à une image et l’utiliser.

Chaque vidéo de référence dure au moins 4 secondes, et 30 secondes au maximum au total. Les images ont de 32 à 5 000 pixels de chaque côté.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 32 000 caractères |
| Images de référence | Jusqu’à 20 |
| Vidéos de référence | Jusqu’à 5 |
| Audio de référence | Jusqu’à 5 clips |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |
| Taille des vidéos et de l’audio | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Tailles | `1680:720`, `1280:720`, `960:720`, `720:720`, `720:960`, `720:1280` |

## Prix {#price}

| | |
| --- | --- |
| 720p | 8 crédits par seconde, soit 0,08 $ |
| Références | Sans supplément |
| Exemple | Une vidéo de dix secondes utilise 80 crédits, soit 0,80 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Meta. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

::sample text-to-video--muse_video_2
