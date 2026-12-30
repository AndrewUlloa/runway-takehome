---
outdated: true
title: Entrées
summary: Les formats, tailles et proportions acceptés pour vos images, vidéos et sons.
type: reference
updated: 2026-12-30
related:
  - /assets/uploads: Envoyer un fichier qui dépasse ces limites
  - /errors/troubleshooting: Corriger un fichier refusé
  - /guides/choose-a-model: Trouver les entrées acceptées par chaque modèle
---

## Limites de taille {#size-limits}

| Type | Lien HTTPS | URI de données | Import |
| --- | --- | --- | --- |
| Image | 16 Mo | 5 Mo | 200 Mo |
| Vidéo | 32 Mo | 5 Mo | 200 Mo |
| Audio | 32 Mo | 5 Mo | 200 Mo |

Un URI de données pèse environ un tiers de plus que son fichier. Pour rester sous 5 Mo, partez d’un fichier de 3,3 Mo au plus. Un modèle peut avoir sa propre limite, plus basse.

## Règles pour les liens {#rules-for-links}

- Utilisez `https://` et un nom de domaine, pas une adresse IP.
- Gardez une adresse de 2 048 caractères au plus.
- Répondez aux requêtes `HEAD`, avec un `Content-Type` et un `Content-Length` exacts. Runway n’accepte pas `application/octet-stream`.
- N’utilisez pas de redirection. Runway ne la suit pas.
- Si vous bloquez les robots, autorisez l’agent utilisateur qui commence par `RunwayML API/`.

## Règles pour les URI de données {#rules-for-data-uris}

Commencez par le type du fichier, puis le texte en base64 : `data:image/jpeg;base64,`. Un URI de données fonctionne partout où un lien fonctionne, sauf indication contraire du champ.

## Que choisir {#which-one-to-use}

Un lien est le plus rapide, car Runway peut commencer avant l’arrivée du fichier. Un URI de données évite une étape pour un petit fichier, mais ralentit la requête elle-même. L’[import](/assets/uploads) convient à tout le reste.

## Images {#images}

| Format | Content-Type |
| --- | --- |
| JPEG | `image/jpeg` ou `image/jpg` |
| PNG | `image/png` |
| WebP | `image/webp` |

Le GIF ne fonctionne pas. Pour une image de référence, restez entre 640 × 640 pixels et la 4K. Aucun côté ne peut dépasser 8 000 pixels.

## Vidéos {#videos}

| Fichier | Content-Type | Codecs |
| --- | --- | --- |
| `.mp4` | `video/mp4` | H.264, H.265, AV1 |
| `.mov` | `video/quicktime` | H.264, H.265, ProRes |
| `.mkv` | `video/x-matroska` | H.264, H.265, VP8, VP9, AV1 |
| `.webm` | `video/webm` | VP8, VP9, AV1 |
| `.3gp` | `video/3gpp` | H.264 |
| `.ogv` | `video/ogg` | Theora |

D’anciens formats fonctionnent aussi, mais avec une moins bonne image à taille égale : AVI, FLV, MPEG-2 et MJPEG dans un `.mov`. Runway lit le type dans l’en-tête, pas dans le nom du fichier.

## Audio {#audio}

| Fichier | Content-Type | Codecs |
| --- | --- | --- |
| `.mp3` | `audio/mpeg` ou `audio/mp3` | MP3 |
| `.wav` | `audio/wav`, `audio/wave` ou `audio/x-wav` | PCM |
| `.flac` | `audio/flac` ou `audio/x-flac` | FLAC |
| `.m4a` | `audio/mp4` ou `audio/x-m4a` | AAC, ALAC |
| `.aac` | `audio/aac` ou `audio/x-aac` | AAC |

## Proportions {#shape}

Quand votre image ou votre vidéo ne correspond pas au `ratio` demandé, l’API la recadre à partir du centre. Chaque modèle accepte aussi une plage de proportions. Le nombre est la largeur divisée par la hauteur.

| Modèle | La plus étroite | La plus large |
| --- | --- | --- |
| Gen-4.5 | 0,5 | 2 |
| Gen-4 Turbo et Act-Two | 0,5 | 2,358 |
| Seedance et Kling | 0,4 | 2,5 |
| MiniMax H3 et H3 Max | 0,2 | 4 |
| Veo 3.1 et Gemini Omni Flash | 0,5 | 2 |
| HappyHorse 1.0 | 0,55 | 1,8 |
| Nano Banana et MiniMax H3 Image | 0,25 | 4 |
| Ideogram 4.5 | 0,167 | 6 |

Seedance ne refuse pas une image hors de sa plage. Il ajoute des bandes noires.

## Photos pour la 3D {#3d-pictures}

Envoyez des vues d’un seul objet. Trellis 2 prend exactement une photo, de 4 096 pixels au plus de chaque côté. Pour Tripo et Hunyuan, consultez [Ajouter d’autres vues](/guides/3d#add-more-views).
