---
title: PixVerse V7
summary: Vidéo de 60 secondes maximum en 480p, 720p, 1080p et 2k, avec audio natif activable, animation à partir d’une première image et jusqu’à 30 images, 5 vidéos et 5 audios de référence.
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

- [Vidéo vers vidéo](/api/video-to-video)

## Références et points de terminaison de PixVerse V7 {#pixverse-v7-references-and-endpoints}

PixVerse V7 (`pixverse_v7`) génère de 3 à 60 secondes de vidéo (5 par défaut) avec une `resolution` de `480p`, `720p` (par défaut), `1080p` ou `2k`, en [texte vers vidéo](/api/text-to-video), [image vers vidéo](/api/image-to-video) et [vidéo vers vidéo](/api/video-to-video). L’audio natif est activé par défaut (`audio: true`) et peut être désactivé (`audio: false`) sans changer le prix. `seed`, facultatif, accepte un entier de `0` à `2147483647`.

| Point de terminaison | Mode | `promptText` | `ratio` | Références |
| - | - | - | - | - |
| `POST /v1/text_to_video` | Texte vers vidéo ou références vers vidéo | Obligatoire (2 048 octets UTF-8 maximum) | `16:9` (par défaut), `4:3`, `3:2`, `21:9`, `1:1`, `9:16`, `3:4`, `2:3` ; `auto` (par défaut) avec des références visuelles | Jusqu’à 30 images, 5 vidéos et 5 clips audio |
| `POST /v1/image_to_video` | Première image vers vidéo (URI `promptImage` ou `[{ uri, position: "first" }]`) | Facultatif (2 048 octets UTF-8 maximum) | Non accepté (suit le format de l’image d’entrée) | Non pris en charge |
| `POST /v1/video_to_video` | Vidéo vers vidéo ou références vers vidéo (`promptVideo` occupe l’un des 5 emplacements vidéo) | Obligatoire (2 048 octets UTF-8 maximum) | `auto` (par défaut) ou l’un des 8 formats ci-dessus | `promptVideo`, plus 4 `referenceVideos`, 30 images et 5 clips audio maximum |

En texte vers vidéo sans image ni vidéo de référence, `ratio: "auto"` est refusé. L’image vers vidéo ne peut pas être associée à `references`, `referenceVideos` ou `referenceAudio`.

### Limites des références et citation dans le prompt {#reference-limits-and-prompt-addressing}

- **`references`** (images) : jusqu’à 30 objets `{ uri, tag? }` avec des tags uniques et facultatifs. Citez-les dans `promptText` avec `@Image1`, `@Image2` ou `@<tag>`. Les images de plus de 2048 px d’un côté sont redimensionnées automatiquement pour tenir dans 2048×2048.
- **`referenceVideos`** (MP4 ou MOV) : 5 clips maximum en texte vers vidéo, ou 4 en vidéo vers vidéo car `promptVideo` occupe un emplacement. Chaque clip dure de 3 à 30 secondes (32 Mo maximum par URL HTTPS, ou 47 Mo par [import éphémère](/assets/uploads)) ; la durée totale des vidéos ne peut pas dépasser 30 secondes. Citez-les avec `@Video1`, `@Video2`, etc.
- **`referenceAudio`** (MP3, M4A ou WAV) : 5 clips maximum, de 3 à 30 secondes et de 15 Mo maximum chacun ; la durée totale de l’audio ne peut pas dépasser 30 secondes. Il faut au moins une image ou une vidéo de référence. Citez-les avec `@Audio1`, `@Audio2`, etc.

::sample reference-everything

Consultez les [tarifs](/guides/pricing#video-generation-pricing) par résolution et la facturation des vidéos de référence.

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
