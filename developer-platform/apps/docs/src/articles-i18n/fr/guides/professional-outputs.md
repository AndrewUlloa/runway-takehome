---
outdated: true
title: Sorties professionnelles
summary: Obtenez du ProRes, des séquences d’images, de la couleur 10 bits ou du HDR, prêts pour un outil de montage ou d’étalonnage.
type: reference
updated: 2026-12-30
related:
  - /guides/upscale-hdr: Convertir une vidéo existante
  - /guides/pricing#professional-formats: Ce que chaque format ajoute
  - /assets/outputs: Comment télécharger les fichiers
---

## Choisir un format {#choose-a-format}

Définissez `outputFormat` dans la requête. [Gen-4.5](/models/gen4.5) accepte tous ces formats. [Aleph 2.0](/models/aleph2) accepte les quatre premiers.

| outputFormat | Vous obtenez |
| --- | --- |
| `mp4` | Une vidéo H.264. C’est le format par défaut. |
| `prores` | Un `.mov` ProRes |
| `png_sequence` | Un `.zip` d’images PNG, avec un `.wav` s’il y a du son |
| `sdr_rec709_10bit` | Une vidéo HEVC 10 bits en plage standard |
| `hdr10` | Une vidéo HEVC 10 bits, BT.2020 avec PQ |
| `hlg` | Une vidéo HEVC 10 bits, BT.2020 avec HLG |
| `hdr_pq_12bit_master` | Un `.mov` 12 bits 4:4:4 sans perte, BT.2020 avec PQ |
| `hdr_prores` | Un `.mov` ProRes, BT.2020 avec PQ |
| `hdr_png_sequence` | Un `.zip` d’images PNG 16 bits |
| `hdr_exr_sequence` | Un `.zip` d’images EXR en demi-précision, en BT.2020 linéaire, où 1.0 vaut 100 nits |
| `hdr_exr_acescg_sequence_1_3` | Des images EXR en ACEScg, pour ACES 1.3 |
| `hdr_exr_acescg_sequence_2_0` | Des images EXR en ACEScg, pour ACES 2.0 |

Les séquences HDR sont accompagnées d’un fichier qui décrit leur couleur, et d’un `.wav` séparé s’il y a du son.

## Définir le profil ProRes {#set-the-prores-profile}

Pour `prores`, `proresProfile` peut valoir `422 Proxy`, `422 LT`, `422`, `422 HQ`, `4444` ou `4444 XQ`. La valeur par défaut est `4444`.

Pour `hdr_prores`, il peut valoir `422`, `422 HQ` ou `4444`. La valeur par défaut est `422 HQ`.

## Travailler en ACES {#work-in-aces}

Lisez les images ACEScg avec la transformation d’entrée standard `ACES - ACEScg`. Votre vue ACES correspond alors à l’image livrée par Runway. Le fichier `colorimetry.json` indique la version d’ACES.

## Autres modèles {#other-models}

- **[HappyWan Prime](/models/happywan_prime)** crée de la 4K en plage standard ou en HDR, sans seconde étape. Réglez `dynamicRange` sur `hdr` et choisissez un `ratio` 4K.
- **[Seedance 2.5](/models/seedance2_5)** peut renvoyer un `.mov` aux couleurs plus précises, au même prix. Réglez `outputFormat` sur `mov`.
- **Seedance 2.0,** dans ses trois versions, conserve plus de détails avec `bitrate` réglé sur `high`. Le fichier est plus lourd et le prix reste le même.

::sample happywan-hdr

## Convertir une vidéo que vous avez {#convert-a-video-you-have}

[Ruby](/models/ruby) transforme toute vidéo standard en HDR, y compris une vidéo modifiée par Aleph. Si la source a de la transparence, `hdr_prores` et les formats EXR la conservent.
