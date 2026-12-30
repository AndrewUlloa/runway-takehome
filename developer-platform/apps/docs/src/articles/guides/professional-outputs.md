---
title: Professional outputs
summary: Get ProRes, image sequences, 10-bit color or HDR, ready for an editing or grading tool.
type: reference
updated: 2026-12-30
related:
  - /guides/upscale-hdr: Convert a video you already have
  - /guides/pricing#professional-formats: What each format adds
  - /assets/outputs: How to download the files
---

## Choose a format

Set `outputFormat` in the request. [Gen-4.5](/models/gen4.5) accepts every format here. [Aleph 2.0](/models/aleph2) accepts the first four.

| outputFormat | You get |
| --- | --- |
| `mp4` | H.264 video. This is the default. |
| `prores` | A ProRes `.mov` |
| `png_sequence` | A `.zip` of PNG frames, with a `.wav` when there is sound |
| `sdr_rec709_10bit` | 10-bit HEVC video in standard range |
| `hdr10` | 10-bit HEVC video, BT.2020 with PQ |
| `hlg` | 10-bit HEVC video, BT.2020 with HLG |
| `hdr_pq_12bit_master` | A lossless 12-bit 4:4:4 `.mov`, BT.2020 with PQ |
| `hdr_prores` | A ProRes `.mov`, BT.2020 with PQ |
| `hdr_png_sequence` | A `.zip` of 16-bit PNG frames |
| `hdr_exr_sequence` | A `.zip` of half-float EXR frames in linear BT.2020, where 1.0 is 100 nits |
| `hdr_exr_acescg_sequence_1_3` | EXR frames in ACEScg, for ACES 1.3 |
| `hdr_exr_acescg_sequence_2_0` | EXR frames in ACEScg, for ACES 2.0 |

HDR sequences come with a file that describes their color, and a separate `.wav` when there is sound.

## Set the ProRes profile

For `prores`, `proresProfile` can be `422 Proxy`, `422 LT`, `422`, `422 HQ`, `4444` or `4444 XQ`. The default is `4444`.

For `hdr_prores` it can be `422`, `422 HQ` or `4444`. The default is `422 HQ`.

## Work in ACES

Read the ACEScg frames with the standard `ACES - ACEScg` input transform. Your ACES view then matches the picture that Runway delivered. The `colorimetry.json` file names the ACES version.

## Other models

- **[HappyWan Prime](/models/happywan_prime)** makes 4K in standard range or HDR without a second step. Set `dynamicRange` to `hdr`, and choose a 4K `ratio`.
- **[Seedance 2.5](/models/seedance2_5)** can return a `.mov` with more precise color, at the same price. Set `outputFormat` to `mov`.
- **Seedance 2.0,** in all three versions, keeps more detail with `bitrate` set to `high`. The file is larger and the price is the same.

::sample happywan-hdr

## Convert a video you have

[Ruby](/models/ruby) turns any standard video into HDR, including one that Aleph edited. If the source has transparency, `hdr_prores` and the EXR formats keep it.
