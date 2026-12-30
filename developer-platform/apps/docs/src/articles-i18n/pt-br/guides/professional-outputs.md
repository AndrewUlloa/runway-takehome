---
outdated: true
title: Saídas profissionais
summary: Receba ProRes, sequências de imagens, cor de 10 bits ou HDR, prontos para uma ferramenta de edição ou de color grading.
type: reference
updated: 2026-12-30
related:
  - /guides/upscale-hdr: Converta um vídeo que você já tem
  - /guides/pricing#professional-formats: Quanto cada formato acrescenta
  - /assets/outputs: Como baixar os arquivos
---

## Escolha um formato {#choose-a-format}

Defina `outputFormat` na requisição. O [Gen-4.5](/models/gen4.5) aceita todos os formatos daqui. O [Aleph 2.0](/models/aleph2) aceita os quatro primeiros.

| outputFormat | Você recebe |
| --- | --- |
| `mp4` | Vídeo H.264. É o padrão. |
| `prores` | Um `.mov` ProRes |
| `png_sequence` | Um `.zip` de quadros PNG, com um `.wav` quando há som |
| `sdr_rec709_10bit` | Vídeo HEVC de 10 bits em faixa padrão |
| `hdr10` | Vídeo HEVC de 10 bits, BT.2020 com PQ |
| `hlg` | Vídeo HEVC de 10 bits, BT.2020 com HLG |
| `hdr_pq_12bit_master` | Um `.mov` 4:4:4 de 12 bits sem perdas, BT.2020 com PQ |
| `hdr_prores` | Um `.mov` ProRes, BT.2020 com PQ |
| `hdr_png_sequence` | Um `.zip` de quadros PNG de 16 bits |
| `hdr_exr_sequence` | Um `.zip` de quadros EXR em meia precisão, em BT.2020 linear, em que 1.0 equivale a 100 nits |
| `hdr_exr_acescg_sequence_1_3` | Quadros EXR em ACEScg, para ACES 1.3 |
| `hdr_exr_acescg_sequence_2_0` | Quadros EXR em ACEScg, para ACES 2.0 |

As sequências HDR vêm com um arquivo que descreve a cor delas e um `.wav` separado quando há som.

## Defina o perfil ProRes {#set-the-prores-profile}

Para `prores`, `proresProfile` pode ser `422 Proxy`, `422 LT`, `422`, `422 HQ`, `4444` ou `4444 XQ`. O padrão é `4444`.

Para `hdr_prores`, pode ser `422`, `422 HQ` ou `4444`. O padrão é `422 HQ`.

## Trabalhe em ACES {#work-in-aces}

Leia os quadros ACEScg com a transformação de entrada padrão `ACES - ACEScg`. Sua visualização ACES então corresponde à imagem que a Runway entregou. O arquivo `colorimetry.json` informa a versão do ACES.

## Outros modelos {#other-models}

- **[HappyWan Prime](/models/happywan_prime)** cria 4K em faixa padrão ou HDR sem uma segunda etapa. Defina `dynamicRange` como `hdr` e escolha um `ratio` 4K.
- **[Seedance 2.5](/models/seedance2_5)** pode retornar um `.mov` com cores mais precisas pelo mesmo preço. Defina `outputFormat` como `mov`.
- **Seedance 2.0,** nas três versões, mantém mais detalhes com `bitrate` definido como `high`. O arquivo fica maior e o preço é o mesmo.

::sample happywan-hdr

## Converta um vídeo que você tem {#convert-a-video-you-have}

O [Ruby](/models/ruby) transforma qualquer vídeo padrão em HDR, inclusive um editado pelo Aleph. Se a origem tiver transparência, `hdr_prores` e os formatos EXR a mantêm.
