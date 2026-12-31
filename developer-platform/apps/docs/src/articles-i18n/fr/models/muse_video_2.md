---
title: Muse Video 2
summary: Vidéo 720p de 4 à 30 secondes avec audio généré, avec jusqu’à 20 images, 5 vidéos et 5 audios de référence.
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

## Références de Muse Video 2 {#muse-video-2-references}

Muse Video 2 de Meta (`muse_video_2`) génère de 4 à 30 secondes de vidéo 720p avec audio en [texte vers vidéo](/api/text-to-video). `duration` est un entier, 10 secondes par défaut. `promptText` est obligatoire et accepte jusqu’à 32 000 caractères. L’audio est toujours inclus.

Réglez `ratio` sur `1680:720`, `1280:720`, la valeur par défaut, `960:720`, `720:720`, `720:960` ou `720:1280`. Ces valeurs correspondent à 21:9, 16:9, 4:3, 1:1, 3:4 et 9:16. Il n’y a pas de paramètre `resolution`.

Vous pouvez combiner ces champs de référence dans une même requête :

| Champ | Forme de l’objet | Limites | Mention dans `promptText` |
| - | - | - | - |
| `references` | `{ "uri": "...", "tag": "hero" }`, avec `tag` facultatif | Jusqu’à 20 images | `@Image1`, `@Image2` ou `@hero` |
| `referenceVideos` | `{ "type": "video", "uri": "..." }` | Jusqu’à 5 vidéos, d’au moins 4 secondes chacune et de 30 secondes au total | `@Video1`, `@Video2` |
| `referenceAudio` | `{ "type": "audio", "uri": "..." }` | Jusqu’à 5 clips MP3 ou WAV | `@Audio1`, `@Audio2` |

Numérotez chaque type de média séparément, à partir de 1, dans l’ordre du tableau. L’API redimensionne et recadre les vidéos de référence au format de sortie. Consultez les [exigences des références](/assets/inputs#muse-video-2-reference-inputs) pour les dimensions et les limites de fichier, et les [tarifs](/guides/pricing#video-generation-pricing) pour les coûts.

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
