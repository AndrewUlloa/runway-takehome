---
title: Tarifs et coûts de l’API
summary: Comprenez les tarifs et les coûts de Runway Dev. Consultez les tarifs de Gen-4.5, Seedance, Kling, GPT Image et d’autres modèles pour établir le budget de votre intégration de vidéo IA.
type: reference
updated: 2026-12-30
related:
  - /guides/models: Comparer tous les modèles
  - /usage/autobilling: Acheter des crédits automatiquement
  - /guides/usage-and-performance: Voir ce que vous avez dépensé
---

Chaque génération lancée sur Runway Dev coûte des crédits. Ils s’achètent pour un projet au prix de 0,01 $ par crédit dans le portail développeur. Une taxe de vente peut s’appliquer selon votre localisation. [Créez un compte](/sign-up) pour commencer avec Runway Dev.

Les générations passant par un [Model Router](/model-routers) sont facturées au tarif standard du modèle choisi par le routeur. Les métadonnées de la réponse indiquent le modèle utilisé et le coût réel en crédits.

## Tarifs de génération de vidéos {#video-generation-pricing}

| Modèle | Tarifs |
| - | - |
| `muse_video_2` (720p) | 8 crédits par seconde de sortie, sans supplément pour les images, vidéos ou sons de référence |
| `kling2.5_turbo_pro` | 12 crédits par seconde |
| `kling3.0_standard` (sans audio) | 9 crédits par seconde |
| `kling3.0_standard` (avec audio) | 13 crédits par seconde |
| `kling3.0_pro` (sans audio) | 12 crédits par seconde |
| `kling3.0_pro` (avec audio) | 17 crédits par seconde |
| `kling3.0_4k` | 43 crédits par seconde |
| `klingO3_standard` | 13 crédits par seconde |
| `klingO3_pro` | 17 crédits par seconde |
| `klingO3_4k` | 43 crédits par seconde |
| `kling_4_flash` (720p) | 9,4 crédits par seconde sans vidéo d’entrée ; avec une vidéo d’entrée, 6,3 crédits par seconde de sortie, plus 6,3 crédits par seconde sur la plus longue des deux durées : total des vidéos d’entrée ou sortie. Arrondi au crédit supérieur ; minimum de 29 crédits |
| `kling_4` (720p) | 20 % de réduction jusqu’au 30 novembre 2026 UTC : 12,56 crédits par seconde sans vidéo d’entrée ; avec une vidéo d’entrée, 7,52 crédits par seconde de sortie, plus 7,52 crédits par seconde sur la plus longue des deux durées : total des vidéos d’entrée ou sortie. Prix catalogue : 15,7 et 9,4 crédits par seconde |
| `kling_4` (1080p) | 20 % de réduction jusqu’au 30 novembre 2026 UTC : 18,8 crédits par seconde sans vidéo d’entrée ; avec une vidéo d’entrée, 11,28 crédits par seconde de sortie, plus 11,28 crédits par seconde sur la plus longue des deux durées : total des vidéos d’entrée ou sortie. Prix catalogue : 23,5 et 14,1 crédits par seconde |
| `kling_4_5` (480p) | 6,6 crédits par seconde (aperçus en brouillon), arrondi au crédit supérieur (minimum de 20 crédits pour 3 s) |
| `kling_4_5` (1080p) | 24,6 crédits par seconde pour la génération directe et l’amélioration d’un brouillon, arrondi au crédit supérieur (minimum de 74 crédits pour 3 s) |
| `pixverse_v7` (480p) | 3,552 crédits par seconde de vidéo de sortie et de référence, arrondi au crédit supérieur (minimum de 11 crédits pour 3 s) ; images et audio de référence sans supplément |
| `pixverse_v7` (720p) | 7,104 crédits par seconde de vidéo de sortie et de référence, arrondi au crédit supérieur (minimum de 22 crédits pour 3 s) ; images et audio de référence sans supplément |
| `pixverse_v7` (1080p) | 14,208 crédits par seconde de vidéo de sortie et de référence, arrondi au crédit supérieur (minimum de 43 crédits pour 3 s) ; images et audio de référence sans supplément |
| `pixverse_v7` (2k) | 26,64 crédits par seconde de vidéo de sortie et de référence, arrondi au crédit supérieur (minimum de 80 crédits pour 3 s) ; images et audio de référence sans supplément |
| `happywan` (480p) | 5 crédits par seconde de sortie, plus 5 crédits par seconde de vidéo d’entrée |
| `happywan` (720p) | 10 crédits par seconde de sortie, plus 10 crédits par seconde de vidéo d’entrée |
| `happywan` (1080p) | 20 crédits par seconde de sortie, plus 20 crédits par seconde de vidéo d’entrée |
| `happywan_prime` (480p) | 6,8 crédits par seconde de sortie, plus 4,08 crédits par seconde de vidéo d’entrée |
| `happywan_prime` (720p) | 14 crédits par seconde de sortie, plus 8,4 crédits par seconde de vidéo d’entrée |
| `happywan_prime` (1080p) | 28 crédits par seconde de sortie, plus 16,8 crédits par seconde de vidéo d’entrée |
| `happywan_prime` (4K SDR) | 51 crédits par seconde de sortie, plus 31 crédits par seconde de vidéo d’entrée |
| `happywan_prime` (4K HDR) | 59 crédits par seconde de sortie, plus 31 crédits par seconde de vidéo d’entrée |
| `wan3` (480p) | 5 crédits par seconde |
| `wan3` (720p) | 10 crédits par seconde |
| `wan3` (1080p) | 20 crédits par seconde |
| `wan3_prime` (480p) | 6,8 crédits par seconde |
| `wan3_prime` (720p) | 14 crédits par seconde |
| `wan3_prime` (1080p) | 28 crédits par seconde |
| `seedance2_6` (720p) | 32 crédits par seconde de sortie, plus 16 crédits par seconde de vidéo d’entrée et de référence (total des vidéos limité à 30 secondes) ; images et audio de référence gratuits (minimum de 128 crédits par génération) |
| `seedance2_6` (1080p) | 72 crédits par seconde de sortie, plus 36 crédits par seconde de vidéo d’entrée et de référence (total des vidéos limité à 30 secondes) ; images et audio de référence gratuits (minimum de 128 crédits par génération) |
| `seedance2_6` (4K) | 117 crédits par seconde de sortie, plus 61 crédits par seconde de vidéo d’entrée et de référence (total des vidéos limité à 30 secondes) ; images et audio de référence gratuits (minimum de 128 crédits par génération) |
| `seedance2_5` (480p) | 20 crédits par seconde de sortie, plus 10 crédits par seconde de vidéo d’entrée et de référence (total des vidéos limité à 30 secondes) ; images et audio de référence gratuits (minimum de 80 crédits par génération) |
| `seedance2_5` (720p) | 30 crédits par seconde de sortie, plus 15 crédits par seconde de vidéo d’entrée et de référence (total des vidéos limité à 30 secondes) ; images et audio de référence gratuits (minimum de 80 crédits par génération) |
| `seedance2_5` (1080p) | 68 crédits par seconde de sortie, plus 34 crédits par seconde de vidéo d’entrée et de référence (total des vidéos limité à 30 secondes) ; images et audio de référence gratuits (minimum de 80 crédits par génération) |
| `seedance2_5` (4K) | 110 crédits par seconde de sortie, plus 57 crédits par seconde de vidéo d’entrée et de référence (total des vidéos limité à 30 secondes) ; images et audio de référence gratuits (minimum de 80 crédits par génération) |
| `seedance2_5_flash` (480p) | 13 crédits par seconde de sortie, plus 7 crédits par seconde de vidéo d’entrée et de référence (total des vidéos limité à 30 secondes) ; images et audio de référence gratuits (minimum de 52 crédits par génération) |
| `seedance2_5_flash` (720p) | 20 crédits par seconde de sortie, plus 10 crédits par seconde de vidéo d’entrée et de référence (total des vidéos limité à 30 secondes) ; images et audio de référence gratuits (minimum de 52 crédits par génération) |
| `grok_imagine_1_5` (480p) | 10 crédits par seconde, plus 1 crédit par image ou audio de référence (y compris l’image de départ en image vers vidéo) |
| `grok_imagine_1_5` (720p) | 16 crédits par seconde, plus 1 crédit par image ou audio de référence (y compris l’image de départ en image vers vidéo) |
| `grok_imagine_1_5` (1080p) | 29 crédits par seconde, plus 1 crédit par image ou audio de référence (y compris l’image de départ en image vers vidéo) |
| `grok_imagine_1_5_lite` (480p) | 2 crédits par seconde, plus 1 crédit pour l’image de départ en image vers vidéo |
| `grok_imagine_1_5_lite` (720p) | 3 crédits par seconde, plus 1 crédit pour l’image de départ en image vers vidéo |
| `grok_imagine_1_5_lite` (1080p) | 14 crédits par seconde, plus 1 crédit pour l’image de départ en image vers vidéo |
| `seedance2` (480p) | 14 crédits par seconde (minimum de 56 crédits par génération) |
| `seedance2` (720p) | 30 crédits par seconde (minimum de 56 crédits par génération) |
| `seedance2` (1080p) | 40 crédits par seconde (minimum de 56 crédits par génération) |
| `seedance2` (4K) | 150 crédits par seconde (minimum de 56 crédits par génération) |
| `seedance2_fast` (480p) | 11 crédits par seconde (minimum de 44 crédits par génération) |
| `seedance2_fast` (720p) | 24 crédits par seconde (minimum de 44 crédits par génération) |
| `seedance2_mini` (480p) | 7 crédits par seconde (minimum de 28 crédits par génération) |
| `seedance2_mini` (720p) | 15 crédits par seconde (minimum de 28 crédits par génération) |
| `h3_max` (480p) | 5 crédits par seconde |
| `h3_max` (768p) | 8 crédits par seconde |
| `hailuo3` (768P) | 10 crédits par seconde, plus 2 crédits par image de référence ou image clé (y compris l’image de départ en image vers vidéo) ; vidéo de référence facturée au même tarif par seconde que la sortie (dans la limite de 15 secondes) |
| `hailuo3` (2K) | 15 crédits par seconde, plus 2 crédits par image de référence ou image clé (y compris l’image de départ en image vers vidéo) ; vidéo de référence facturée au même tarif par seconde que la sortie (dans la limite de 15 secondes) |
| `aleph2` | 28 crédits par seconde (minimum de 56 crédits par génération) |
| `gen4.5` | 12 crédits par seconde |
| `gen4_turbo` | 5 crédits par seconde |
| `act_two` | 5 crédits par seconde |
| `veo3.1 (audio)` | 40 crédits par seconde |
| `veo3.1 (no audio)` | 20 crédits par seconde |
| `veo3.1_fast (audio)` | 15 crédits par seconde |
| `veo3.1_fast (no audio)` | 10 crédits par seconde |
| `happyhorse_1_0` (720p) | 15 crédits par seconde |
| `happyhorse_1_0` (1080p) | 30 crédits par seconde |
| `gemini_omni_flash` (texte vers vidéo) | 10 crédits par seconde |
| `gemini_omni_flash` (image vers vidéo) | 10 crédits par seconde, plus 1 crédit pour l’image du premier plan |
| `gemini_omni_flash` (vidéo vers vidéo) | 11 crédits par seconde de vidéo d’entrée (dans la limite de 10 secondes), plus 1 crédit par image de référence |
| `gemini_omni_flash_1.2` (360p) | 2 crédits par seconde, plus 1 crédit par image de référence ou image clé et 1 crédit par seconde de vidéo d’entrée |
| `gemini_omni_flash_1.2` (720p) | 7 crédits par seconde, plus 1 crédit par image de référence ou image clé et 1 crédit par seconde de vidéo d’entrée |
| `gemini_omni_flash_1.2` (1080p) | 10 crédits par seconde, plus 1 crédit par image de référence ou image clé et 1 crédit par seconde de vidéo d’entrée |
| `gemini_omni_flash_1.2` (4K) | 21 crédits par seconde, plus 1 crédit par image de référence ou image clé et 1 crédit par seconde de vidéo d’entrée |
| `gemini_omni_flash_1.1` (360p) | 3,4 crédits par seconde, plus 1 crédit par image de référence (y compris l’image de départ en image vers vidéo) et 1 crédit par seconde de vidéo d’entrée |
| `gemini_omni_flash_1.1` (720p) | 10 crédits par seconde, plus 1 crédit par image de référence (y compris l’image de départ en image vers vidéo) et 1 crédit par seconde de vidéo d’entrée |
| `gemini_omni_flash_1.1` (1080p) | 15 crédits par seconde, plus 1 crédit par image de référence (y compris l’image de départ en image vers vidéo) et 1 crédit par seconde de vidéo d’entrée |
| `gemini_omni_flash_1.1` (4K) | 30 crédits par seconde, plus 1 crédit par image de référence (y compris l’image de départ en image vers vidéo) et 1 crédit par seconde de vidéo d’entrée |

[HappyWan Prime 4K](/models/happywan_prime#happywan-prime-4k-output) est en SDR par défaut. Cinq secondes de sortie avec deux secondes de vidéo d’entrée coûtent 317 crédits (3,17 $) en SDR (`5 × 51 + 2 × 31`) ou 357 crédits (3,57 $) en HDR (`5 × 59 + 2 × 31`). Comptez toutes les secondes de vidéo d’entrée et de référence. L’audio ne change pas le prix. Pour les modifications, la durée de sortie suit celle de la source. Le calculateur n’estime que la sortie.

En 4K, une génération Seedance 2.5 de 5 secondes sans vidéo de référence coûte 550 crédits (5,50 $). Avec 5 secondes de vidéo d’entrée ou de référence, elle passe à 835 crédits (8,35 $) : `5 × 110 + 5 × 57`. Les images et l’audio de référence sont sans supplément. Le calculateur ci-dessous n’estime que le coût de la sortie ; ajoutez séparément les vidéos d’entrée et de référence.

Le mode brouillon de Seedance 2.5 utilise les mêmes tarifs. Un aperçu (`draft: true` en texte vers vidéo, image vers vidéo ou vidéo vers vidéo) est facturé au tarif 480p. L’amélioration de cet aperçu en 1080p (`draftTaskId` en texte vers vidéo) est facturée au tarif 1080p pour la même durée de sortie et la même vidéo d’entrée. Les deux appels sont facturés séparément. Consultez le [mode brouillon](/models/seedance2_5#seedance-2-5-draft-mode). Avec Seedance 2.6, Seedance 2.5 et Seedance 2.5 Flash, `outputFormat: "mov"` est facturé au même tarif que le format `mp4` par défaut. Seedance 2.6 et Seedance 2.5 Flash n’ont pas de mode brouillon. Seedance 2.0, 2.0 Fast et 2.0 Mini facturent `bitrate: "standard"` (par défaut) et `bitrate: "high"` au même tarif.

`audio` vaut `true` par défaut. Kling 3.0 Standard et Pro appliquent le tarif sans audio lorsque `audio` vaut `false`. Kling 3.0 4K applique le même tarif dans les deux cas. Kling O3 est facturé aux tarifs ci-dessus, que `audio` vaille `false` ou non. La vidéo vers vidéo de Kling O3 est facturée par seconde de vidéo d’entrée.

Kling 4.0 inclut l’audio, sans option pour le désactiver. Les montants sont arrondis au crédit supérieur. Jusqu’au 30 novembre 2026 UTC, le montant au prix catalogue est arrondi, puis réduit de 20 % et de nouveau arrondi : une vidéo 720p de 5 secondes sans vidéo d’entrée revient à 64 crédits. Les prix catalogue s’appliquent à partir du 1 décembre 2026 UTC. La vidéo d’entrée est une source en vidéo vers vidéo ou toute vidéo de référence. Chaque extrait compte pour 30 secondes au maximum, et le total des entrées est limité à 30 secondes. Pour une modification, la durée de sortie est celle de la vidéo source.

### Formats de sortie professionnels et HDR {#professional-and-hdr-output-formats}

Ces formats ajoutent un supplément par seconde au tarif du modèle. Ils sont disponibles sur Gen-4.5 et Aleph 2.0 : consultez [Sorties professionnelles](/guides/professional-outputs#editorial-containers) pour les valeurs `outputFormat` prises en charge par chaque modèle.

| Formats | Supplément |
| - | - |
| `prores`, `png_sequence` | 5 crédits par seconde |
| Profils 10 bits et HDR (`hdr10`, `hlg`, `sdr_rec709_10bit`, `hdr_pq_12bit_master`, `hdr_prores`, `hdr_png_sequence`, `hdr_exr_sequence`, `hdr_exr_acescg_sequence_1_3`, `hdr_exr_acescg_sequence_2_0`) | 20 crédits par seconde ; 40 crédits par seconde si la sortie dépasse 4 mégapixels (environ 4K) |

`kling_4_flash` inclut l’audio au même prix sur tous les points de terminaison. La durée de vidéo d’entrée est la somme de la source et des extraits de référence, chacun limité à 20 secondes, avec un total de 20 secondes. Les images de référence ne sont pas facturées. Le total est arrondi une fois par génération. Par exemple, une sortie de 5 secondes coûte 47 crédits sans vidéo d’entrée, 63 crédits avec 3 secondes de vidéo d’entrée et 95 crédits avec 10 secondes. Le calculateur ne couvre que les requêtes sans vidéo d’entrée. La promotion Kling 4.0 ne s’applique pas à Flash.

`gemini_omni_flash_1.2` utilise 720p par défaut. Le total des frais de sortie, d’images et de vidéo d’entrée est arrondi au crédit supérieur, avec un minimum de 6 crédits par requête. Avec `duration: "auto"`, la génération et l’extension réservent 15 secondes de sortie, puis sont ajustées à la durée générée, arrondie à la seconde supérieure (de 3 à 15 secondes). L’extension ne facture que les nouvelles images ajoutées, plus la vidéo d’entrée. La modification facture la durée de la vidéo d’entrée au tarif de sortie, plus les frais de vidéo d’entrée et d’images de référence. Le calculateur ci-dessous n’inclut ni les frais de référence ni la facturation propre à chaque mode de ce modèle ; utilisez plutôt ces tarifs.

`pixverse_v7` utilise `720p` par défaut et facture au même tarif par seconde la sortie et les vidéos de référence (y compris `promptVideo` en vidéo vers vidéo). La durée totale des vidéos de référence est arrondie une fois à la seconde supérieure, et chaque génération au crédit supérieur. Par exemple, une vidéo `720p` de 5 secondes sans vidéo de référence coûte 36 crédits (0,36 $) ; 4,2 secondes de vidéo de référence comptent pour 5 secondes (`10 × 7.104`), soit 72 crédits (0,72 $). Les images et l’audio de référence, ainsi que l’activation d’`audio`, sont sans supplément. Le calculateur ci-dessous n’estime que la sortie, sans vidéo de référence.

## Tarifs de génération 3D {#3d-generation-pricing}

Chaque requête génère un maillage GLB. Un crédit coûte 0,01 $. Le calculateur ci-dessous ne prend pas en charge la génération 3D ; utilisez plutôt ces tableaux.

| Modèle | Crédits par maillage |
| - | - |
| `trellis_2` | 25 avec `resolution: 512`, 30 avec `1024` (par défaut), 35 avec `1536` |
| `tripo3d_h3_1` | 10 pour une entrée texte ou 20 pour une entrée image, plus les options de texture et de géométrie ci-dessous |
| `tripo3d_h3_5` | 30 sans textures, ou de 40 à 60 avec textures selon leur qualité, plus 15 pour une géométrie détaillée ([détails](#tripo-h3-5-options)) |
| `hunyuan_3d_3_1_pro` | 38, plus 15 pour chaque option activée ci-dessous |

Les réglages `textureSize`, `decimationTarget` et `remesh` de Trellis 2 ne changent pas le prix.

### Options de Tripo H3.1 {#tripo-h3-1-options}

Ajoutez ces frais au prix de base de l’entrée texte ou image :

| Option | Crédits supplémentaires |
| - | - |
| Sans textures : `texture: false` et `pbr: false` | 0 |
| Textures standard : `textureQuality: "standard"` | 10 |
| Textures détaillées : `textureQuality: "detailed"` | 20 |
| Géométrie détaillée : `geometryQuality: "detailed"` | 20 |

`texture` et `pbr` valent `true` par défaut ; PBR active les textures même si `texture` vaut `false`. Les qualités de texture et de géométrie sont `standard` par défaut. La qualité de texture n’est pas facturée si les textures et PBR sont désactivés.

Une requête par défaut coûte **20 crédits (0,20 $)** à partir de texte ou **30 crédits (0,30 $)** à partir d’images. Avec des textures et une géométrie détaillées, comptez 50 crédits à partir de texte ou 60 à partir d’images. Les vues de référence supplémentaires sont sans supplément.

### Options de Tripo H3.5 {#tripo-h3-5-options}

Tripo H3.5 coûte le même prix pour une entrée texte ou image :

| Textures | Crédits par maillage |
| - | - |
| Sans textures : `texture: false` et `pbr: false` | 30 |
| Textures standard : `textureQuality: "standard"` | 40 |
| Textures détaillées : `textureQuality: "detailed"` | 50 |
| Textures extrêmes : `textureQuality: "extreme"` | 60 |

Une géométrie détaillée (`geometryQuality: "detailed"`) ajoute 15 crédits. Comme pour H3.1, `texture` et `pbr` valent `true` par défaut, et la qualité de texture n’est pas facturée si les deux sont désactivés. `faceLimit`, `autoSize`, `upscale` et les vues de référence supplémentaires ne changent pas le prix.

Une requête par défaut coûte **40 crédits (0,40 $)**. Des textures extrêmes avec une géométrie détaillée atteignent le prix maximal, soit 75 crédits (0,75 $).

### Options de Hunyuan 3D 3.1 Pro {#hunyuan-3d-3-1-pro-options}

| Option | Crédits supplémentaires |
| - | - |
| Matériaux PBR : `enablePbr: true` | 15 |
| Plusieurs images de référence | 15 au total, et non par image |
| `faceCount` différent de 500 000 | 15 |

Les valeurs par défaut sont `generateType: "Normal"`, `enablePbr: false` et `faceCount: 500000`. La sortie sans textures (`generateType: "Geometry"`) a le même prix de base et ne peut pas utiliser PBR. Les frais sont additionnés, puis arrondis une fois au crédit supérieur : la base de 37,5 crédits passe à **38 crédits (0,38 $)**, ou à **83 crédits (0,83 $)** avec les trois options.

## Tarifs de génération d’images {#image-generation-pricing}

| Modèle | Tarifs |
| - | - |
| `gen4_image` | 5 crédits par image 720p, 8 crédits par image 1080p |
| `gen4_image_turbo` | 2 crédits par image, quelle que soit la résolution |
| `muse_image` | 1 crédit par image, quelle que soit la résolution |
| `muse_image_2` | 1 crédit par image, multiplié par `outputCount` ; images de référence sans supplément |
| `grok_imagine_image_2` | De 4 à 8 crédits par image, selon la qualité et la résolution, plus 1 crédit par image de référence ([détails](#grok-imagine-image-2)) |
| `krea_image_3` | 6 crédits par image, quels que soient le format, le mode de réflexion ou la variante. Images de référence sans supplément |
| `minimax_h3_image` | De 3 à 18 crédits par image, ou de 4 à 27 avec `highspeed: true`, selon la résolution et le nombre de références ([détails](#minimax-h3-image)) |
| `seedream5.5` | 2 crédits par image 1K ou 1.5K, 4 crédits par image 2K, plus 0,8 crédit par image de référence ([détails](#seedream-5-5)) |
| `seedream5.5_layers` | 2 crédits par image 1K ou 1.5K, 4 crédits par image 2K ou auto, pour l’image de base et chaque calque ([détails](#seedream-5-5-layers)) |
| `seedream5_pro` | 5 crédits par image 1K, 9 crédits par image 2K |
| `seedream5_pro_layers` | 3 crédits par image 1K ou 1.5K, 5 crédits par image 2K ou auto, pour l’image de base et chaque calque ([détails](#seedream-5-pro-layers)) |
| `seedream5_lite` | 4 crédits par image, quelle que soit la résolution |
| `seedream5_flash` | 2 crédits par image, quelle que soit la résolution |
| `gemini_image3_pro` | 20 crédits par image 1K ou 2K, 40 crédits par image 4K |
| `gemini_image3.1_flash` | 5 crédits par image 512px, 7 crédits par image 1K, 11 crédits par image 2K, 16 crédits par image 4K |
| `gemini_image3.1_flash_lite` | 4 crédits par image 1K |
| `nano_banana_3` | 4 crédits par image 1K, 6 crédits par image 2K, 12 crédits par image 4K, 35 crédits par image 8K. Les modifications par masque sont facturées au prix 1K ; les créations SVG, 24 crédits chacune |
| `nano_banana_3_layers` | 24 crédits par décomposition, quel que soit le nombre de calques renvoyés |
| `nano_banana_2.1` | 4 crédits par image 1K, 6 crédits par image 2K, 12 crédits par image 4K |
| `ideogram_4_5` | De 1 à 25 crédits par image, selon la qualité ([détails](#ideogram-4-5-and-4-0)) |
| `ideogram_4_0` | De 4 à 11 crédits par image, selon la qualité ([détails](#ideogram-4-5-and-4-0)) |
| `ideogram_vector` | De 11 à 35 crédits par SVG, selon le point de terminaison, la qualité et les références ([détails](#ideogram-vector)) |
| `gpt_image_2` | De 1 à 41 crédits par image, selon la qualité et la résolution ([détails](#gpt-image-2)) |
| `gpt_image_2_6_flare` | De 2 à 19 crédits par image PNG, JPEG ou WebP, plus 1 crédit par image de référence ; GIF et SVG tarifés à part ([détails](#gpt-image-2-6-flare-and-sunburst)) |
| `gpt_image_2_6_sunburst` | De 2 à 19 crédits par image PNG, JPEG ou WebP, plus 1 crédit par image de référence ; GIF et SVG tarifés à part ([détails](#gpt-image-2-6-flare-and-sunburst)) |
| `gpt_image_2_5_flare` | De 1 à 75 crédits par image, selon la qualité, la résolution et le format, plus 1 crédit par image de référence ([détails](#gpt-image-2-5-flare-and-sunburst)) |
| `gpt_image_2_5_sunburst` | De 1 à 75 crédits par image, selon la qualité, la résolution et le format, plus 1 crédit par image de référence ([détails](#gpt-image-2-5-flare-and-sunburst)) |
| `bria_fibo_1_5` | 5 crédits par image 1MP, 10 crédits par image 4MP |
| `bria_fibo_edit_1_5` | 5 crédits par image |
| `gemini_2.5_flash` | 5 crédits par image, quelle que soit la résolution |

### Grok Imagine Image 2 {#grok-imagine-image-2}

`grok_imagine_image_2` est facturé `outputCount × perImage + referenceCount × 1`. Chaque image de référence coûte 1 crédit, facturé une fois par requête et non par image de sortie : par exemple, quatre images 1K `medium` avec deux références donnent `4 × 6 + 2` = 26 crédits. La qualité par défaut est `medium` ; toute valeur autre que `low` (y compris si `quality` est omis) est facturée comme `medium`. `auto_1k` et `auto_2k` sont facturés aux paliers 1K et 2K. Une génération 1K simple coûte 6 crédits (le minimum). Avec `outputCount` limité à 4 et les références à 3, une requête coûte au maximum 35 crédits.

| Qualité | 1K (y compris `auto_1k`) | 2K (y compris `auto_2k`) |
| - | - | - |
| `low` | 4 | 6 |
| `medium` | 6 | 8 |

### MiniMax H3 Image {#minimax-h3-image}

`minimax_h3_image` est facturé `outputCount` fois le nombre de crédits par image ci-dessous. `auto_1k`, `auto_2k` et `auto_4k` utilisent les colonnes 1K, 2K et 4K. `highspeed` vaut false par défaut. Le tarif de chaque image dépend du nombre d’images de référence de la requête, et en ajouter une ne le change pas toujours. Par exemple, une image 2K Highspeed avec 4 images de référence coûte 7 crédits, et quatre images 4K à partir de texte seul coûtent 28 crédits. Le [calculateur de coût](https://docs.dev.runwayml.com/guides/pricing#cost-calculator) fait ce calcul pour toute requête.

| Références | 1K | 2K | 4K | 1K Highspeed | 2K Highspeed | 4K Highspeed |
| - | - | - | - | - | - | - |
| 0 | 3 | 3 | 7 | 4 | 4 | 14 |
| 1 | 3 | 3 | 8 | 5 | 5 | 14 |
| 2 | 4 | 4 | 8 | 6 | 6 | 15 |
| 3 | 4 | 5 | 8 | 7 | 7 | 16 |
| 4 | 5 | 5 | 9 | 7 | 7 | 17 |
| 5 | 6 | 6 | 10 | 8 | 8 | 18 |
| 6 | 6 | 7 | 11 | 9 | 9 | 19 |
| 7 | 7 | 8 | 11 | 10 | 10 | 19 |
| 8 | 8 | 8 | 12 | 11 | 11 | 20 |
| 9 | 9 | 9 | 13 | 12 | 12 | 21 |
| 10 | 9 | 10 | 14 | 13 | 13 | 22 |
| 11 | 10 | 11 | 14 | 13 | 14 | 23 |
| 12 | 11 | 12 | 15 | 14 | 14 | 24 |
| 13 | 12 | 12 | 16 | 15 | 15 | 25 |
| 14 | 12 | 13 | 17 | 16 | 16 | 25 |
| 15 | 13 | 14 | 18 | 17 | 17 | 26 |
| 16 | 14 | 15 | 18 | 18 | 18 | 27 |

### Seedream 5.5 {#seedream-5-5}

`seedream5.5` est facturé `outputCount × (perImage + referenceCount × 0.8)`, arrondi au crédit supérieur par requête. `auto_1k`, `auto_1.5k` et `auto_2k` sont facturés aux tarifs 1K, 1.5K et 2K. Par exemple, quatre images 2K avec deux images de référence donnent `4 × (4 + 1.6)` = 22,4, soit 23 crédits.

### Seedream 5.5 Layers {#seedream-5-5-layers}

`seedream5.5_layers` est facturé par image renvoyée, en comptant l’image de base et chaque calque, plus 0,8 crédit pour l’image source, arrondi au crédit supérieur. Une décomposition réserve des crédits pour `maxImages` (30 par défaut), puis est ajustée au nombre d’images renvoyées. Par défaut, elle réserve 61 crédits en 1K ou 1.5K et 121 crédits en 2K ou auto. Par exemple, une décomposition 2K qui renvoie une image de base et 8 calques coûte 37 crédits. La tâche ne démarre que si vous avez assez de crédits pour toute la réservation : réduisez `maxImages` pour réserver moins.

### Seedream 5 Pro Layers {#seedream-5-pro-layers}

`seedream5_pro_layers` est facturé par image renvoyée, en comptant l’image de base et chaque calque. Une décomposition renvoie au plus 17 images (une image de base et 16 calques) : elle réserve donc 51 crédits en 1K ou 1.5K et 85 crédits en 2K ou auto, puis est ajustée au nombre d’images renvoyées. Par exemple, une décomposition 2K qui renvoie une image de base et 8 calques coûte 45 crédits. La tâche ne démarre que si vous avez assez de crédits pour toute la réservation.

### Ideogram 4.5 et 4.0 {#ideogram-4-5-and-4-0}

`ideogram_4_5` et `ideogram_4_0` sont facturés en crédits par image × `outputCount`, quelle que soit la résolution. `ideogram_4_5` utilise par défaut `medium` à partir d’images de référence et `high` dans les autres cas, y compris `preciseEdit` ; `very_low` exige des images de référence et n’est pas disponible avec `preciseEdit`. `ideogram_4_0` utilise `medium` par défaut. Par exemple, quatre images `medium` avec `ideogram_4_5` coûtent 32 crédits.

| Qualité | `ideogram_4_5` | `ideogram_4_0` |
| - | - | - |
| `very_low` | 1 | — |
| `low` | 4 | 4 |
| `medium` | 8 | 7 |
| `high` | 25 | 11 |

### Ideogram Vector {#ideogram-vector}

`ideogram_vector` renvoie un SVG par requête. En texte vers image, il est facturé selon `quality`, `medium` par défaut. `high` coûte plus cher lorsque la requête inclut des images de référence. Convertir une image avec `POST /v1/image_to_vector` coûte 11 crédits, quel que soit le `vectorizationMode`.

| Requête | `ideogram_vector` |
| - | - |
| Texte vers image, `low` | 14 |
| Texte vers image, `medium` | 17 |
| Texte vers image, `high` | 22 |
| Texte vers image, `high` avec images de référence | 35 |
| Image vers vecteur | 11 |

### GPT Image 2 {#gpt-image-2}

`gpt_image_2` est facturé en crédits par image × `outputCount`. La résolution `auto` est facturée au palier 4K. La qualité par défaut est `high`. Par exemple, quatre images 1K `medium` coûtent 20 crédits.

| Qualité | 1K / 2K | 4K (y compris `auto`) |
| - | - | - |
| `low` | 1 | 2 |
| `medium` | 5 | 11 |
| `high` | 20 | 41 |
| `auto` | 20 | 41 |

### GPT Image 2.6 Flare et Sunburst {#gpt-image-2-6-flare-and-sunburst}

En PNG, JPEG et WebP, `gpt_image_2_6_flare` et `gpt_image_2_6_sunburst` sont facturés selon les tableaux ci-dessous, aux mêmes résolutions que [GPT Image 2.5](#gpt-image-2-5-flare-and-sunburst). `high` coûte le même prix que sur GPT Image 2.5 ; `low` et `medium` coûtent plus cher. `xhigh` et `max` ne sont pas pris en charge. Les deux modèles utilisent par défaut `quality: "high"` et `reasoningEffort: "high"`. L’effort de raisonnement ne change pas le prix. Les sorties `png`, `jpeg` et `webp` coûtent le même prix. Les frais de référence et l’ajustement `auto` de GPT Image 2.5 s’appliquent, avec un `outputCount` de 1 à 10 (1 par défaut) et un minimum de 2 crédits par image. Avec `ratio: "auto"`, la requête est débitée d’avance de 9 crédits en `low`, 16 en `medium` et 19 en `high`. Par exemple, un PNG carré 1K `high` avec une image de référence coûte 12 crédits.

**1K**

| Qualité | 1:1 | 4:5, 5:4 | 3:4, 4:3 | 2:3, 3:2 | 9:16, 16:9 | 21:9 |
| - | - | - | - | - | - | - |
| `low` | 5 | 4 | 4 | 3 | 2 | 2 |
| `medium` | 9 | 6 | 6 | 5 | 4 | 3 |
| `high` | 11 | 8 | 7 | 6 | 5 | 4 |

**2K**

| Qualité | 1:1 | 4:5, 5:4 | 3:4, 4:3 | 2:3, 3:2 | 9:16, 16:9 | 21:9 |
| - | - | - | - | - | - | - |
| `low` | 8 | 5 | 5 | 4 | 3 | 3 |
| `medium` | 13 | 9 | 8 | 7 | 5 | 4 |
| `high` | 16 | 11 | 10 | 8 | 6 | 5 |

**4K**

| Qualité | 1:1 | 4:5, 5:4 | 3:4, 4:3 | 2:3, 3:2 | 9:16, 16:9 | 21:9 |
| - | - | - | - | - | - | - |
| `low` | 9 | 8 | 7 | 6 | 5 | 4 |
| `medium` | 16 | 13 | 12 | 11 | 9 | 6 |
| `high` | 19 | 15 | 14 | 13 | 11 | 7 |

**La sortie GIF** est tarifée par animation, selon `quality` et `frameCount` (9 par défaut). `frameDurationMs` ne change pas le prix. Multipliez la valeur du tableau par `outputCount`.

| Première et dernière image | `low` | `medium` | `high` |
| - | - | - | - |
| 2–8 | 2 | 4 | 4 |
| 9–12 | 4 | 7 | 8 |
| 13–16 | 6 | 10 | 12 |

**La sortie SVG** reprend les prix PNG ci-dessus, plus 50 crédits de création par sortie. Avec `ratio: "auto"`, la partie image suit les mêmes règles d’avance et d’ajustement ; les 50 crédits restent dus. GIF et SVG n’acceptent pas d’images de référence.

### GPT Image 2.5 Flare et Sunburst {#gpt-image-2-5-flare-and-sunburst}

`gpt_image_2_5_flare` et `gpt_image_2_5_sunburst` sont facturés selon les tableaux ci-dessous : (crédits par image + 1 crédit par image de référence) × `outputCount`. Les images de référence sont facturées pour chaque image générée, et non une fois par requête. Le prix par image dépend de la qualité, du palier de résolution et du format de `ratio` : les images carrées coûtent le plus cher, les plus larges ou plus hautes moins. Avec `ratio: "auto"`, la requête est débitée d’avance au prix 4K carré, puis ajustée au prix carré du palier de l’image produite. La qualité par défaut est `high`. Par exemple, une image 2K `high` 16:9 avec deux images de référence coûte 8 crédits.

**1K** (1:1: `1920:1920`; 4:5, 5:4: `1536:1920`, `1920:1536`; 3:4, 4:3: `1440:1920`, `1920:1440`; 2:3, 3:2: `1280:1920`, `1920:1280`; 9:16, 16:9: `1088:1920`, `1920:1088`; 21:9: `2048:880`)

| Qualité | 1:1 | 4:5, 5:4 | 3:4, 4:3 | 2:3, 3:2 | 9:16, 16:9 | 21:9 |
| - | - | - | - | - | - | - |
| `low` | 2 | 1 | 1 | 1 | 1 | 1 |
| `medium` | 3 | 2 | 2 | 2 | 2 | 1 |
| `high` | 11 | 8 | 7 | 6 | 5 | 4 |
| `xhigh` | 19 | 13 | 12 | 10 | 8 | 6 |
| `max` | 42 | 29 | 26 | 22 | 17 | 12 |

**2K** (1:1: `2560:2560`; 4:5, 5:4: `2048:2560`, `2560:2048`; 3:4, 4:3: `1920:2560`, `2560:1920`; 2:3, 3:2: `1712:2560`, `2560:1712`; 9:16, 16:9: `1440:2560`, `2560:1440`; 21:9: `2912:1248`)

| Qualité | 1:1 | 4:5, 5:4 | 3:4, 4:3 | 2:3, 3:2 | 9:16, 16:9 | 21:9 |
| - | - | - | - | - | - | - |
| `low` | 2 | 2 | 2 | 1 | 1 | 1 |
| `medium` | 4 | 3 | 3 | 2 | 2 | 2 |
| `high` | 16 | 11 | 10 | 8 | 6 | 5 |
| `xhigh` | 28 | 19 | 17 | 14 | 11 | 8 |
| `max` | 63 | 43 | 38 | 31 | 24 | 18 |

**4K** (1:1: `2880:2880`; 4:5, 5:4: `2560:3200`, `3200:2560`; 3:4, 4:3: `2448:3264`, `3264:2448`; 2:3, 3:2: `2336:3504`, `3504:2336`; 9:16, 16:9: `2160:3840`, `3840:2160`; 21:9: `3840:1648`)

| Qualité | 1:1 | 4:5, 5:4 | 3:4, 4:3 | 2:3, 3:2 | 9:16, 16:9 | 21:9 |
| - | - | - | - | - | - | - |
| `low` | 3 | 2 | 2 | 2 | 2 | 1 |
| `medium` | 5 | 4 | 4 | 4 | 3 | 2 |
| `high` | 19 | 15 | 14 | 13 | 11 | 7 |
| `xhigh` | 34 | 27 | 25 | 23 | 19 | 12 |
| `max` | 75 | 60 | 55 | 50 | 43 | 26 |

## Tarifs d’agrandissement d’images {#image-upscale-pricing}

| Modèle | Tarifs |
| - | - |
| `magnific_precision_upscaler_v2` | 25 crédits par image, ou 150 crédits si la sortie dépasse 4096px |
| `nano_banana_3_upscale` | 6 crédits par image 2K, 12 crédits par image 4K, 35 crédits par image 8K |

## Tarifs d’agrandissement de vidéos {#video-upscale-pricing}

`magnific_video_upscaler_creative` est facturé par image de sortie, et non par seconde de vidéo. Crédits = `ceil(USD / 0.01)`, où `USD = rate × fps × duration_seconds`. Minimum de 1 crédit par génération. Si `fpsBoost` est activé, le nombre d’images de sortie peut différer de l’entrée et modifier le coût. La conversion de la fréquence d’images sur le même point de terminaison est facturée à part : consultez les [tarifs d’Enhance Frame Rate](#enhance-frame-rate-pricing).

| Résolution | USD par image | Exemple (10 s à 30fps) |
| - | - | - |
| `720p`, `1k` | $0.007 | 210 crédits |
| `2k` | $0.009 | 270 crédits |
| `4k` | $0.012 | 360 crédits |

## Tarifs d’Enhance Frame Rate {#enhance-frame-rate-pricing}

Enhance Frame Rate (`enhance_frame_rate`) convertit une vidéo à la fréquence d’images voulue avec `POST /v1/video_upscale`. Facturé par seconde d’entrée.

| Modèle | Tarifs |
| - | - |
| `enhance_frame_rate` | 1 crédit pour 2 secondes |

## Tarifs de conversion SDR vers HDR {#sdr-to-hdr-pricing}

Ruby (`ruby`) convertit une vidéo SDR en véritable HDR avec `POST /v1/video_to_hdr`. Facturé par seconde de sortie, à la résolution de la source.

| Modèle | Tarifs |
| - | - |
| `ruby` | 20 crédits par seconde ; 40 crédits par seconde si la source dépasse 4 mégapixels (environ 4K) |

## Tarifs de génération audio {#audio-generation-pricing}

| Modèle | Tarifs |
| - | - |
| `fish_s2_1_pro` | 4 crédits pour 1 000 caractères (1 crédit pour 250), arrondi au crédit supérieur par requête (minimum de 1 crédit) |
| `fish_drama_3` | 4 crédits pour 1 000 caractères (1 crédit pour 250), arrondi au crédit supérieur par requête (minimum de 1 crédit) |
| `ace_music_v1` | 12 crédits par chanson |
| `mirelo_sfx_2_1` | 2 crédits par seconde d’audio et par variante, arrondi au crédit supérieur (minimum de 1 crédit) |
| `seed_audio` | 0,25 crédits par seconde (minimum de 5 crédits par génération) |
| `eleven_v4` | 2,2 crédits pour 1 000 caractères jusqu’au 12 octobre 2026 PT, puis 5 crédits pour 1 000 caractères (minimum de 1 crédit) |
| `eleven_v4_turbo` | 3 crédits pour 1 000 caractères (minimum de 1 crédit) |
| `eleven_v3` | 1 crédit pour 50 caractères (minimum de 1 crédit) |
| `eleven_multilingual_v2` | 1 crédit pour 50 caractères |
| `eleven_text_to_sound_v2` | 1 crédit par seconde d’audio demandée, arrondi au supérieur (minimum de 1 crédit). Sans `duration`, 30 crédits sont réservés et les secondes inutilisées sont remboursées après la génération |
| `eleven_music_v2_5` | 196 crédits pour 10 minutes de durée demandée (environ 0,33 crédit par seconde), arrondi au crédit supérieur (minimum de 1 crédit) |
| `mirelo_sfx_2_0` | 2 crédits par seconde d’audio et par variante, arrondi au crédit supérieur (minimum de 1 crédit) |
| `eleven_voice_isolation` | 1 crédit pour 6 s d’audio |
| `eleven_voice_dubbing` | 1 crédit pour 2 s d’audio |
| `eleven_multilingual_sts_v2` | 1 crédit pour 3 s d’audio |

## Tarifs du temps réel {#real-time-pricing}

| Modèle | Tarifs |
| - | - |
| `gwm1_avatars` (sessions en temps réel) | 2 crédits au départ, puis 2 crédits toutes les 6 secondes |
| `gwm1_avatars` (vidéos d’avatars, `POST /v1/avatar_videos`) | 1 crédit pour 3 secondes de vidéo. Les scripts textuels ajoutent 1 crédit pour 50 caractères, arrondi au supérieur, pour la synthèse vocale (minimum de 2 crédits par vidéo) |

## Tarifs des recettes {#recipe-pricing}

| Recipe | Tarifs |
| - | - |
| `product_ad` | 720p : 200 crédits pour une vidéo de 4 secondes, plus 36 crédits par seconde supplémentaire. 1080p : 216 crédits pour une vidéo de 4 secondes, plus 40 crédits par seconde supplémentaire. (4 secondes minimum, 15 secondes maximum par génération) |
| `product_swap` | 720p : 212 crédits pour une vidéo de 4 secondes, plus 36 crédits par seconde supplémentaire. 1080p : 228 crédits pour une vidéo de 4 secondes, plus 40 crédits par seconde supplémentaire. (4 secondes minimum, 15 secondes maximum par génération) |
| `product_ugc` | 720p : 192 crédits pour une vidéo de 4 secondes, plus 36 crédits par seconde supplémentaire. 1080p : 208 crédits pour une vidéo de 4 secondes, plus 40 crédits par seconde supplémentaire. (4 secondes minimum, 15 secondes maximum par génération) |
| `multi_shot_video` | 720p : 13 crédits par seconde de vidéo. 1080p : 17 crédits par seconde de vidéo. (5 secondes minimum, 15 secondes maximum par génération) |
| `ad_localization` | 21 crédits par image localized |
| `marketing_stock_image` | 8 crédits par appel pour le traitement du prompt, plus 1 à 20 crédits par image générée selon `quality` (mêmes paliers 1K/2K que les [tarifs de génération d’images](#image-generation-pricing)) × `outputCount`. Par défaut (`outputCount: 4`, `quality: high`) : **88 crédits** au total. |
| `product_campaign_image` | 36 crédits par image 1080p (4 images générées par appel) |
