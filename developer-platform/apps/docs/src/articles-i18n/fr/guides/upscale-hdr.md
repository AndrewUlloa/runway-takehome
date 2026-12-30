---
title: Agrandir et ajouter du HDR
summary: Agrandissez une image ou une vidéo, changez sa cadence ou convertissez-la en HDR.
type: guide
updated: 2026-12-30
related:
  - /guides/professional-outputs: Tous les formats HDR et ProRes
  - /guides/pricing: Les prix à l’image ou à la seconde
---

## Quel modèle utiliser {#which-model-to-use}

| Vous voulez | Modèle | Limite |
| --- | --- | --- |
| Une image plus grande, jusqu’à 16 fois | [Magnific Precision Upscaler](/models/magnific_precision_upscaler_v2) |
| Une image en 2K, 4K ou 8K | [Nano Banana 3 Upscale](/models/nano_banana_3_upscale) | L’image doit être plus petite que la taille demandée |
| Une vidéo jusqu’en 4K | [Magnific Video Upscaler](/models/magnific_video_upscaler_creative) | 30 secondes |
| Une nouvelle cadence d’images | [Enhance Frame Rate](/models/enhance_frame_rate) | 300 secondes |
| Une vidéo en HDR | [Ruby](/models/ruby) | 30 secondes, jusqu’en 4K |

## Agrandir une image {#upscale-an-image}

::sample image-upscale

Nano Banana 3 Upscale prend plutôt une taille cible, et garde les proportions de votre image.

::sample nano-banana-upscale

## Agrandir une vidéo {#upscale-a-video}

Réglez `resolution` sur `720p`, `1k`, `2k` ou `4k`. Le prix dépend du nombre d’images : un clip à 60 images par seconde coûte donc deux fois plus qu’un clip à 30.

::sample video-upscale

## Changer la cadence d’images {#change-the-frame-rate}

Le même point de terminaison change la cadence si vous choisissez `enhance_frame_rate`. Réglez `targetFramerate` sur l’une de ces valeurs : `24`, `25`, `30`, `48`, `50`, `60`, `120`, `23_98`, `29_97` ou `59_94`.

::sample video-upscale--enhance_frame_rate

## Convertir une vidéo en HDR {#turn-a-video-into-hdr}

Ruby prend une vidéo standard et renvoie du vrai HDR. Il refuse une vidéo déjà en HDR.

::sample video-to-hdr
