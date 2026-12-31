---
title: Sorties professionnelles
summary: Générez en HDR avec Gen-4.5 ou HappyWan Prime, choisissez des formats de pipeline avec Gen-4.5 et Aleph 2.0, ou agrandissez une vidéo existante, changez sa fréquence d’images et convertissez-la de SDR en HDR.
type: reference
updated: 2026-12-30
related:
  - /guides/upscale-hdr: Convertir une vidéo existante
  - /guides/pricing#professional-and-hdr-output-formats: Ce que chaque format ajoute
  - /assets/outputs: Comment télécharger les fichiers
---

Les productions professionnelles exigent souvent une résolution, une fréquence d’images ou un étalonnage que l’extrait généré n’offre pas. Le pipeline a aussi souvent besoin d’un conteneur qu’il peut ouvrir directement, comme ProRes ou une séquence PNG.

Runway Dev répond à ces deux besoins : [Gen-4.5](/models/gen4.5) et [Aleph 2.0](/models/aleph2) génèrent ces formats nativement. Nous proposons aussi des modèles de postproduction qui agrandissent une vidéo existante, changent sa fréquence d’images ou la convertissent de SDR en HDR.

## Conteneurs de montage {#editorial-containers}

[Gen-4.5](/models/gen4.5) et [Aleph 2.0](/models/aleph2) peuvent livrer du ProRes, une séquence PNG ou le `.mp4` H.264 par défaut dès la requête de génération. Ces fichiers restent en plage dynamique standard. Le [HDR](#generate-hdr-video) fait l’objet d’une livraison distincte.

Pour générer des sorties dans ces formats, il suffit d’indiquer un `outputFormat` dans votre requête :

| `outputFormat` | Livraison |
| - | - |
| `mp4` (par défaut) | H.264 `.mp4` |
| `prores` | ProRes `.mov` |
| `png_sequence` | `.zip` d’images PNG (plus un `.wav` séparé si la sortie comporte de l’audio) |

Pour `prores`, vous pouvez définir `proresProfile` (`422 Proxy`, `422 LT`, `422`, `422 HQ`, `4444` ou `4444 XQ` ; `4444` par défaut).

Ces deux modèles peuvent aussi livrer du SDR Rec.709 10 bits, lorsque l’étalonnage exige plus de précision que le H.264 8 bits. Ce fichier reste en SDR.

| `outputFormat` | Livraison | Modèles |
| - | - | - |
| `sdr_rec709_10bit` | HEVC Main 10, Rec.709 `.mp4` | Gen-4.5, Aleph 2.0 |

`prores` et `png_sequence` ajoutent 5 crédits par seconde. Le SDR 10 bits applique le supplément par seconde le plus élevé. Consultez les [tarifs](/guides/pricing#professional-and-hdr-output-formats).

[Seedance 2.5](/models/seedance2_5) peut livrer un `.mov` au lieu du `.mp4` par défaut : définissez `outputFormat: "mov"` en texte vers vidéo, image vers vidéo ou vidéo vers vidéo. Il conserve une meilleure précision des couleurs pour l’étalonnage et le compositing, au même prix que `mp4`. Les [aperçus en brouillon](/models/seedance2_5#seedance-2-5-draft-mode) sont uniquement en `.mp4`.

[Seedance 2.0](/models/seedance2), Seedance 2.0 Fast et Seedance 2.0 Mini produisent par défaut un débit standard. Définissez `bitrate: "high"` pour conserver plus de détails avec moins d’artefacts de compression, au prix d’un fichier plus volumineux. Les deux réglages coûtent le même prix.

## Générer une vidéo HDR {#generate-hdr-video}

Le HDR (plage dynamique étendue) enregistre une plage de luminosité plus large que la plage dynamique standard (SDR). Les hautes lumières gardent des détails qu’un fichier SDR écrêterait : c’est ce qu’exigent la lecture HDR, la télédiffusion et le cinéma. Un `.mp4` H.264 par défaut est en SDR et ne peut pas contenir cette plage.

[Gen-4.5](/models/gen4.5) peut générer du HDR nativement. Définissez `outputFormat` sur l’une des valeurs HDR ci-dessous.

[Ruby](/models/ruby) convertit toute vidéo SDR, y compris une modification Aleph, en HDR avec [`POST /v1/video_to_hdr`](/api/video-to-hdr). Les entrées doivent être en SDR, durer au plus 30 secondes et ne pas dépasser 4K.

### 4K natif en SDR et HDR avec HappyWan Prime {#native-4k-sdr-and-hdr-with-happywan-prime}

[HappyWan Prime](/models/happywan_prime#happywan-prime-4k-output) utilise `dynamicRange` au lieu d’`outputFormat`. Choisissez un `ratio` 4K et définissez `dynamicRange` sur `"hdr"` pour le HDR. Omettez-le ou utilisez `"sdr"` pour le SDR. Dans les deux cas, vous recevez directement un [MP4 HEVC 10 bits](/assets/outputs#happywan-prime-4k-video), sans étape d’agrandissement ni de conversion. Les [tarifs 4K](/guides/pricing#video-generation-pricing) incluent la plage dynamique choisie.

### HDR et grande profondeur de bits (Gen-4.5 uniquement) {#hdr-and-high-bit-depth-gen-4-5-only}

Les sorties HDR de Gen-4.5 sont de véritables rendus HDR, étalonnés en BT.2020 avec des métadonnées HDR10 mesurées.

| `outputFormat` | Livraison |
| - | - |
| `hdr10` | HEVC Main 10, BT.2020 + PQ `.mp4` |
| `hlg` | HEVC Main 10, BT.2020 + HLG `.mp4` |
| `hdr_pq_12bit_master` | `.mov` 12 bits 4:4:4 BT.2020 + PQ (sans perte) |
| `hdr_prores` | BT.2020 + PQ ProRes `.mov` |
| `hdr_png_sequence` | `.zip` d’images PNG 16 bits + fichier annexe de colorimétrie (plus un `.wav` séparé si la sortie comporte de l’audio) |
| `hdr_exr_sequence` | `.zip` d’images OpenEXR en demi-précision, en lumière linéaire BT.2020 (1.0 = 100 nits) + fichier annexe de colorimétrie (plus un `.wav` séparé si la sortie comporte de l’audio) |
| `hdr_exr_acescg_sequence_1_3` | La livraison EXR en ACEScg référencé à la scène, pour les pipelines ACES 1.3 : se lit avec la transformation d’entrée standard `ACES - ACEScg` |
| `hdr_exr_acescg_sequence_2_0` | La même livraison ACEScg référencée à la scène, pour les pipelines ACES 2.0 (inversée avec l’ACES 2.0 Output Transform) |

Pour `hdr_prores`, `proresProfile` accepte `422`, `422 HQ` ou `4444` (`422 HQ` par défaut). Avec `/v1/video_to_hdr`, les sources dotées d’un canal alpha sont livrées en `4444`, quel que soit `proresProfile`.

Les EXR ACEScg sont référencés à la scène : l’image livrée est inversée avec l’ACES 1.3 Output Transform (Rec.2100 PQ, 1000 nits). En lisant les images avec la transformation d’entrée standard `ACES - ACEScg` et en les affichant dans votre pipeline ACES, vous retrouvez donc l’image livrée, sans modifier le nœud Read. Le fichier annexe `colorimetry.json` indique la version d’ACES et la transformation inversée.

Ces formats appliquent le supplément par seconde le plus élevé : consultez les [tarifs](/guides/pricing#professional-and-hdr-output-formats).

## Augmenter la résolution et la fréquence d’images {#upscale-resolution-and-frame-rate}

Un extrait existant peut ne pas atteindre la résolution ou la fréquence d’images exigée par un montage, une norme de diffusion ou un support de lecture.

* **Une résolution plus élevée.** [Magnific Video Upscaler](/models/magnific_video_upscaler_creative) porte la vidéo en 4K. Les entrées durent au plus 30 secondes. Les spécifications complètes figurent dans la [référence de l’agrandissement de vidéo](/api/video-upscale).
* **Une fréquence d’images précise.** [Enhance Frame Rate](/models/enhance_frame_rate) adapte l’extrait, y compris aux fréquences drop-frame. Les entrées durent au plus 300 secondes. Les spécifications complètes figurent dans la [référence de l’agrandissement de vidéo](/api/video-upscale).
