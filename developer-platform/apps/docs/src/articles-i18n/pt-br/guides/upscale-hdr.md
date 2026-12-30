---
title: Faça upscale e adicione HDR
summary: Aumente uma imagem ou um vídeo, mude a taxa de quadros ou converta para HDR.
type: guide
updated: 2026-12-30
related:
  - /guides/professional-outputs: Todos os formatos HDR e ProRes
  - /guides/pricing: Preços por imagem, quadro ou segundo
---

## Qual modelo usar {#which-model-to-use}

| Você quer | Modelo | Limite |
| --- | --- | --- |
| Uma imagem maior, até 16 vezes | [Magnific Precision Upscaler](/models/magnific_precision_upscaler_v2) |
| Uma imagem em 2K, 4K ou 8K | [Nano Banana 3 Upscale](/models/nano_banana_3_upscale) | A imagem precisa ser menor que o tamanho pedido |
| Um vídeo em até 4K | [Magnific Video Upscaler](/models/magnific_video_upscaler_creative) | 30 segundos |
| Uma nova taxa de quadros | [Enhance Frame Rate](/models/enhance_frame_rate) | 300 segundos |
| Um vídeo em HDR | [Ruby](/models/ruby) | 30 segundos, até 4K |

## Faça upscale de uma imagem {#upscale-an-image}

::sample image-upscale

O Nano Banana 3 Upscale recebe um tamanho final e mantém a proporção da sua imagem.

::sample nano-banana-upscale

## Faça upscale de um vídeo {#upscale-a-video}

Defina `resolution` como `720p`, `1k`, `2k` ou `4k`. O preço depende do número de quadros, então um clipe a 60 quadros por segundo custa o dobro de um a 30.

::sample video-upscale

## Mude a taxa de quadros {#change-the-frame-rate}

O mesmo endpoint muda a taxa de quadros quando você escolhe `enhance_frame_rate`. Defina `targetFramerate` com um destes valores: `24`, `25`, `30`, `48`, `50`, `60`, `120`, `23_98`, `29_97` ou `59_94`.

::sample video-upscale--enhance_frame_rate

## Converta um vídeo para HDR {#turn-a-video-into-hdr}

O Ruby recebe um vídeo padrão e retorna HDR de verdade. Ele recusa um vídeo que já é HDR.

::sample video-to-hdr
