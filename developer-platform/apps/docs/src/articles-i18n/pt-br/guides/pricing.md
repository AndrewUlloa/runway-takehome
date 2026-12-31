---
title: Preços e custos da API
summary: Entenda os preços e custos do Runway Dev. Veja as tarifas do Gen-4.5, Seedance, Kling, GPT Image e outros modelos para planejar o orçamento do seu projeto de vídeo com IA.
type: reference
updated: 2026-12-30
related:
  - /guides/models: Compare todos os modelos
  - /usage/autobilling: Compre créditos automaticamente
  - /guides/usage-and-performance: Veja quanto você gastou
---

Cada geração executada no Runway Dev custa créditos. Eles podem ser comprados para um projeto por US$ 0,01 por crédito no portal do desenvolvedor. Impostos sobre vendas podem ser aplicados conforme a sua localização. [Crie uma conta](/sign-up) para começar a criar no Runway Dev.

As gerações roteadas por um [Model Router](/model-routers) são cobradas pela tarifa padrão do modelo que o roteador escolher. Os metadados da resposta informam o modelo usado e o custo efetivo em créditos.

## Preços de geração de vídeo {#video-generation-pricing}

| Modelo | Preços |
| - | - |
| `muse_video_2` (720p) | 8 créditos por segundo de saída, sem cobrança adicional por referências de imagem, vídeo ou áudio |
| `kling2.5_turbo_pro` | 12 créditos por segundo |
| `kling3.0_standard` (sem áudio) | 9 créditos por segundo |
| `kling3.0_standard` (com áudio) | 13 créditos por segundo |
| `kling3.0_pro` (sem áudio) | 12 créditos por segundo |
| `kling3.0_pro` (com áudio) | 17 créditos por segundo |
| `kling3.0_4k` | 43 créditos por segundo |
| `klingO3_standard` | 13 créditos por segundo |
| `klingO3_pro` | 17 créditos por segundo |
| `klingO3_4k` | 43 créditos por segundo |
| `kling_4_flash` (720p) | 9,4 créditos por segundo sem vídeo de entrada; com vídeo de entrada, 6,3 créditos por segundo de saída mais 6,3 créditos por segundo da maior duração entre o total dos vídeos de entrada e a saída. Arredondado para o próximo crédito; mínimo de 29 créditos |
| `kling_4` (720p) | 20% de desconto até 30 de novembro de 2026 UTC: 12,56 créditos por segundo sem vídeo de entrada; com vídeo de entrada, 7,52 créditos por segundo de saída mais 7,52 créditos por segundo da maior duração entre o total dos vídeos de entrada e a saída. Preço de tabela: 15,7 e 9,4 créditos por segundo |
| `kling_4` (1080p) | 20% de desconto até 30 de novembro de 2026 UTC: 18,8 créditos por segundo sem vídeo de entrada; com vídeo de entrada, 11,28 créditos por segundo de saída mais 11,28 créditos por segundo da maior duração entre o total dos vídeos de entrada e a saída. Preço de tabela: 23,5 e 14,1 créditos por segundo |
| `kling_4_5` (480p) | 6,6 créditos por segundo (prévias em rascunho), arredondado para o próximo crédito (mínimo de 20 créditos em 3 s) |
| `kling_4_5` (1080p) | 24,6 créditos por segundo para geração direta e aprimoramento de rascunho, arredondado para o próximo crédito (mínimo de 74 créditos em 3 s) |
| `pixverse_v7` (480p) | 3,552 créditos por segundo de vídeo de saída e de referência, arredondado para um crédito inteiro (mínimo de 11 créditos em 3 s); referências de imagem e áudio não têm custo adicional |
| `pixverse_v7` (720p) | 7,104 créditos por segundo de vídeo de saída e de referência, arredondado para um crédito inteiro (mínimo de 22 créditos em 3 s); referências de imagem e áudio não têm custo adicional |
| `pixverse_v7` (1080p) | 14,208 créditos por segundo de vídeo de saída e de referência, arredondado para um crédito inteiro (mínimo de 43 créditos em 3 s); referências de imagem e áudio não têm custo adicional |
| `pixverse_v7` (2k) | 26,64 créditos por segundo de vídeo de saída e de referência, arredondado para um crédito inteiro (mínimo de 80 créditos em 3 s); referências de imagem e áudio não têm custo adicional |
| `happywan` (480p) | 5 créditos por segundo de saída, mais 5 créditos por segundo de vídeo de entrada |
| `happywan` (720p) | 10 créditos por segundo de saída, mais 10 créditos por segundo de vídeo de entrada |
| `happywan` (1080p) | 20 créditos por segundo de saída, mais 20 créditos por segundo de vídeo de entrada |
| `happywan_prime` (480p) | 6,8 créditos por segundo de saída, mais 4,08 créditos por segundo de vídeo de entrada |
| `happywan_prime` (720p) | 14 créditos por segundo de saída, mais 8,4 créditos por segundo de vídeo de entrada |
| `happywan_prime` (1080p) | 28 créditos por segundo de saída, mais 16,8 créditos por segundo de vídeo de entrada |
| `happywan_prime` (4K SDR) | 51 créditos por segundo de saída, mais 31 créditos por segundo de vídeo de entrada |
| `happywan_prime` (4K HDR) | 59 créditos por segundo de saída, mais 31 créditos por segundo de vídeo de entrada |
| `wan3` (480p) | 5 créditos por segundo |
| `wan3` (720p) | 10 créditos por segundo |
| `wan3` (1080p) | 20 créditos por segundo |
| `wan3_prime` (480p) | 6,8 créditos por segundo |
| `wan3_prime` (720p) | 14 créditos por segundo |
| `wan3_prime` (1080p) | 28 créditos por segundo |
| `seedance2_6` (720p) | 32 créditos por segundo de saída, mais 16 créditos por segundo de vídeo de entrada e de referência (total de vídeo limitado a 30 segundos); imagens e áudio de referência são gratuitos (mínimo de 128 créditos por geração) |
| `seedance2_6` (1080p) | 72 créditos por segundo de saída, mais 36 créditos por segundo de vídeo de entrada e de referência (total de vídeo limitado a 30 segundos); imagens e áudio de referência são gratuitos (mínimo de 128 créditos por geração) |
| `seedance2_6` (4K) | 117 créditos por segundo de saída, mais 61 créditos por segundo de vídeo de entrada e de referência (total de vídeo limitado a 30 segundos); imagens e áudio de referência são gratuitos (mínimo de 128 créditos por geração) |
| `seedance2_5` (480p) | 20 créditos por segundo de saída, mais 10 créditos por segundo de vídeo de entrada e de referência (total de vídeo limitado a 30 segundos); imagens e áudio de referência são gratuitos (mínimo de 80 créditos por geração) |
| `seedance2_5` (720p) | 30 créditos por segundo de saída, mais 15 créditos por segundo de vídeo de entrada e de referência (total de vídeo limitado a 30 segundos); imagens e áudio de referência são gratuitos (mínimo de 80 créditos por geração) |
| `seedance2_5` (1080p) | 68 créditos por segundo de saída, mais 34 créditos por segundo de vídeo de entrada e de referência (total de vídeo limitado a 30 segundos); imagens e áudio de referência são gratuitos (mínimo de 80 créditos por geração) |
| `seedance2_5` (4K) | 110 créditos por segundo de saída, mais 57 créditos por segundo de vídeo de entrada e de referência (total de vídeo limitado a 30 segundos); imagens e áudio de referência são gratuitos (mínimo de 80 créditos por geração) |
| `seedance2_5_flash` (480p) | 13 créditos por segundo de saída, mais 7 créditos por segundo de vídeo de entrada e de referência (total de vídeo limitado a 30 segundos); imagens e áudio de referência são gratuitos (mínimo de 52 créditos por geração) |
| `seedance2_5_flash` (720p) | 20 créditos por segundo de saída, mais 10 créditos por segundo de vídeo de entrada e de referência (total de vídeo limitado a 30 segundos); imagens e áudio de referência são gratuitos (mínimo de 52 créditos por geração) |
| `grok_imagine_1_5` (480p) | 10 créditos por segundo, mais 1 crédito por referência de imagem ou áudio (incluindo o quadro inicial em imagem para vídeo) |
| `grok_imagine_1_5` (720p) | 16 créditos por segundo, mais 1 crédito por referência de imagem ou áudio (incluindo o quadro inicial em imagem para vídeo) |
| `grok_imagine_1_5` (1080p) | 29 créditos por segundo, mais 1 crédito por referência de imagem ou áudio (incluindo o quadro inicial em imagem para vídeo) |
| `grok_imagine_1_5_lite` (480p) | 2 créditos por segundo, mais 1 crédito pelo quadro inicial em imagem para vídeo |
| `grok_imagine_1_5_lite` (720p) | 3 créditos por segundo, mais 1 crédito pelo quadro inicial em imagem para vídeo |
| `grok_imagine_1_5_lite` (1080p) | 14 créditos por segundo, mais 1 crédito pelo quadro inicial em imagem para vídeo |
| `seedance2` (480p) | 14 créditos por segundo (mínimo de 56 créditos por geração) |
| `seedance2` (720p) | 30 créditos por segundo (mínimo de 56 créditos por geração) |
| `seedance2` (1080p) | 40 créditos por segundo (mínimo de 56 créditos por geração) |
| `seedance2` (4K) | 150 créditos por segundo (mínimo de 56 créditos por geração) |
| `seedance2_fast` (480p) | 11 créditos por segundo (mínimo de 44 créditos por geração) |
| `seedance2_fast` (720p) | 24 créditos por segundo (mínimo de 44 créditos por geração) |
| `seedance2_mini` (480p) | 7 créditos por segundo (mínimo de 28 créditos por geração) |
| `seedance2_mini` (720p) | 15 créditos por segundo (mínimo de 28 créditos por geração) |
| `h3_max` (480p) | 5 créditos por segundo |
| `h3_max` (768p) | 8 créditos por segundo |
| `hailuo3` (768P) | 10 créditos por segundo, mais 2 créditos por imagem de referência ou quadro-chave (incluindo o quadro inicial em imagem para vídeo); vídeo de referência cobrado pela mesma tarifa por segundo da saída (limitado a 15 segundos) |
| `hailuo3` (2K) | 15 créditos por segundo, mais 2 créditos por imagem de referência ou quadro-chave (incluindo o quadro inicial em imagem para vídeo); vídeo de referência cobrado pela mesma tarifa por segundo da saída (limitado a 15 segundos) |
| `aleph2` | 28 créditos por segundo (mínimo de 56 créditos por geração) |
| `gen4.5` | 12 créditos por segundo |
| `gen4_turbo` | 5 créditos por segundo |
| `act_two` | 5 créditos por segundo |
| `veo3.1 (audio)` | 40 créditos por segundo |
| `veo3.1 (no audio)` | 20 créditos por segundo |
| `veo3.1_fast (audio)` | 15 créditos por segundo |
| `veo3.1_fast (no audio)` | 10 créditos por segundo |
| `happyhorse_1_0` (720p) | 15 créditos por segundo |
| `happyhorse_1_0` (1080p) | 30 créditos por segundo |
| `gemini_omni_flash` (texto para vídeo) | 10 créditos por segundo |
| `gemini_omni_flash` (imagem para vídeo) | 10 créditos por segundo, mais 1 crédito pela imagem do primeiro quadro |
| `gemini_omni_flash` (vídeo para vídeo) | 11 créditos por segundo de vídeo de entrada (limitado a 10 segundos), mais 1 crédito por imagem de referência |
| `gemini_omni_flash_1.2` (360p) | 2 créditos por segundo, mais 1 crédito por imagem de referência ou quadro-chave e 1 crédito por segundo de vídeo de entrada |
| `gemini_omni_flash_1.2` (720p) | 7 créditos por segundo, mais 1 crédito por imagem de referência ou quadro-chave e 1 crédito por segundo de vídeo de entrada |
| `gemini_omni_flash_1.2` (1080p) | 10 créditos por segundo, mais 1 crédito por imagem de referência ou quadro-chave e 1 crédito por segundo de vídeo de entrada |
| `gemini_omni_flash_1.2` (4K) | 21 créditos por segundo, mais 1 crédito por imagem de referência ou quadro-chave e 1 crédito por segundo de vídeo de entrada |
| `gemini_omni_flash_1.1` (360p) | 3,4 créditos por segundo, mais 1 crédito por imagem de referência (incluindo o quadro inicial em imagem para vídeo) e 1 crédito por segundo de vídeo de entrada |
| `gemini_omni_flash_1.1` (720p) | 10 créditos por segundo, mais 1 crédito por imagem de referência (incluindo o quadro inicial em imagem para vídeo) e 1 crédito por segundo de vídeo de entrada |
| `gemini_omni_flash_1.1` (1080p) | 15 créditos por segundo, mais 1 crédito por imagem de referência (incluindo o quadro inicial em imagem para vídeo) e 1 crédito por segundo de vídeo de entrada |
| `gemini_omni_flash_1.1` (4K) | 30 créditos por segundo, mais 1 crédito por imagem de referência (incluindo o quadro inicial em imagem para vídeo) e 1 crédito por segundo de vídeo de entrada |

O [HappyWan Prime 4K](/models/happywan_prime#happywan-prime-4k-output) usa SDR por padrão. Cinco segundos de saída com dois segundos de vídeo de entrada custam 317 créditos (US$ 3,17) em SDR (`5 × 51 + 2 × 31`) ou 357 créditos (US$ 3,57) em HDR (`5 × 59 + 2 × 31`). Conte todos os segundos de vídeo de entrada e de referência. O áudio não altera o preço. Em edições, a duração da saída segue a do original. A calculadora estima apenas a saída.

Em 4K, uma geração de 5 segundos do Seedance 2.5 sem vídeos de referência custa 550 créditos (US$ 5,50). Com 5 segundos de vídeo de entrada ou de referência, passa a 835 créditos (US$ 8,35): `5 × 110 + 5 × 57`. Referências de imagem e áudio não têm custo adicional. A calculadora abaixo estima só o custo da saída; some à parte os vídeos de entrada e de referência.

O modo rascunho do Seedance 2.5 usa as mesmas tarifas. Uma prévia (`draft: true` em texto para vídeo, imagem para vídeo ou vídeo para vídeo) é cobrada pela tarifa de 480p. Aprimorar essa prévia para 1080p (`draftTaskId` em texto para vídeo) é cobrado pela tarifa de 1080p para a mesma duração de saída e o mesmo vídeo de entrada. As duas chamadas são cobradas separadamente. Veja o [modo rascunho](/models/seedance2_5#seedance-2-5-draft-mode). No Seedance 2.6, Seedance 2.5 e Seedance 2.5 Flash, `outputFormat: "mov"` tem as mesmas tarifas do `mp4` padrão. O Seedance 2.6 e o Seedance 2.5 Flash não têm modo rascunho. O Seedance 2.0, 2.0 Fast e 2.0 Mini cobram `bitrate: "standard"` (o padrão) e `bitrate: "high"` pelas mesmas tarifas.

`audio` tem `true` como padrão. O Kling 3.0 Standard e o Pro usam a tarifa sem áudio quando `audio` é `false`. O Kling 3.0 4K usa a mesma tarifa nos dois casos. O Kling O3 é cobrado pelas tarifas acima, seja `audio` `false` ou não. O vídeo para vídeo do Kling O3 é cobrado por segundo do vídeo de entrada.

O Kling 4.0 inclui áudio e não tem opção para desativá-lo. As cobranças são arredondadas para o próximo crédito. Até 30 de novembro de 2026 UTC, a cobrança pelo preço de tabela é arredondada, recebe 20% de desconto e é arredondada de novo: um vídeo 720p de 5 segundos sem vídeo de entrada custa 64 créditos. Os preços de tabela valem a partir de 1 de dezembro de 2026 UTC. O vídeo de entrada é a origem em vídeo para vídeo ou qualquer vídeo de referência. Cada clipe conta no máximo 30 segundos, e o total de entrada é limitado a 30 segundos. Na edição, a duração da saída é a do vídeo original.

### Formatos de saída profissionais e HDR {#professional-and-hdr-output-formats}

Estes formatos somam um acréscimo por segundo à tarifa do modelo. Estão disponíveis no Gen-4.5 e no Aleph 2.0: veja em [Saídas profissionais](/guides/professional-outputs#editorial-containers) os valores de `outputFormat` aceitos por cada modelo.

| Formatos | Acréscimo |
| - | - |
| `prores`, `png_sequence` | 5 créditos por segundo |
| Perfis de 10 bits e HDR (`hdr10`, `hlg`, `sdr_rec709_10bit`, `hdr_pq_12bit_master`, `hdr_prores`, `hdr_png_sequence`, `hdr_exr_sequence`, `hdr_exr_acescg_sequence_1_3`, `hdr_exr_acescg_sequence_2_0`) | 20 créditos por segundo; 40 créditos por segundo quando a saída passa de 4 megapixels (aproximadamente 4K) |

O `kling_4_flash` inclui áudio pelo mesmo preço em todos os endpoints. A duração do vídeo de entrada é a soma do original e dos clipes de referência, cada um limitado a 20 segundos e com total de 20 segundos. Referências de imagem não têm cobrança separada. O total é arredondado uma vez por geração. Por exemplo, uma saída de 5 segundos sem vídeo de entrada custa 47 créditos; com 3 segundos de vídeo de entrada, 63 créditos; com 10 segundos, 95 créditos. A calculadora cobre só solicitações sem vídeo de entrada. A promoção do Kling 4.0 não vale para o Flash.

O `gemini_omni_flash_1.2` usa 720p por padrão. O total das cobranças de saída, imagem e vídeo de entrada é arredondado para o próximo crédito, com mínimo de 6 créditos por solicitação. Com `duration: "auto"`, a geração e a extensão reservam 15 segundos de saída e depois são ajustadas à duração gerada, arredondada para um segundo inteiro (3–15 segundos). A extensão cobra apenas o trecho novo de saída, mais o vídeo de entrada. A edição cobra a duração do vídeo de entrada pela tarifa de saída, mais as cobranças de vídeo de entrada e de imagens de referência. A calculadora abaixo não inclui as cobranças de referência nem a cobrança por modo deste modelo; use estas tarifas.

O `pixverse_v7` usa `720p` por padrão e cobra os segundos de saída e de vídeo de referência (incluindo `promptVideo` em vídeo para vídeo) pela mesma tarifa por segundo. A duração total dos vídeos de referência é arredondada uma vez para um segundo inteiro, e cada geração, para um crédito inteiro. Por exemplo, um vídeo `720p` de 5 segundos sem vídeo de referência custa 36 créditos (US$ 0,36); com 4,2 segundos de vídeo de referência, que contam como 5 segundos (`10 × 7.104`), custa 72 créditos (US$ 0,72). Referências de imagem, de áudio e a opção `audio` não têm custo adicional. A calculadora abaixo estima só a saída, sem vídeo de referência.

## Preços de geração 3D {#3d-generation-pricing}

Cada solicitação gera uma malha GLB. Um crédito custa US$ 0,01. A calculadora de custos abaixo não inclui geração 3D; use estas tabelas.

| Modelo | Créditos por malha |
| - | - |
| `trellis_2` | 25 com `resolution: 512`, 30 com `1024` (padrão), 35 com `1536` |
| `tripo3d_h3_1` | 10 para entrada de texto ou 20 para entrada de imagem, mais as opções de textura e geometria abaixo |
| `tripo3d_h3_5` | 30 sem texturas, ou 40–60 com texturas conforme a qualidade, mais 15 para geometria detalhada ([detalhes](#tripo-h3-5-options)) |
| `hunyuan_3d_3_1_pro` | 38, mais 15 para cada opção ativada abaixo |

As opções `textureSize`, `decimationTarget` e `remesh` do Trellis 2 não alteram o preço.

### Opções do Tripo H3.1 {#tripo-h3-1-options}

Some estas cobranças ao preço base da entrada de texto ou imagem:

| Opção | Créditos adicionais |
| - | - |
| Sem texturas: `texture: false` e `pbr: false` | 0 |
| Texturas padrão: `textureQuality: "standard"` | 10 |
| Texturas detalhadas: `textureQuality: "detailed"` | 20 |
| Geometria detalhada: `geometryQuality: "detailed"` | 20 |

`texture` e `pbr` têm `true` como padrão; o PBR ativa as texturas mesmo quando `texture` é `false`. As qualidades de textura e de geometria têm `standard` como padrão. A qualidade de textura não é cobrada quando as texturas e o PBR estão desativados.

Solicitações padrão custam **20 créditos (US$ 0,20)** a partir de texto ou **30 créditos (US$ 0,30)** a partir de imagens. Texturas e geometria detalhadas juntas custam 50 créditos a partir de texto ou 60 a partir de imagens. Vistas de referência adicionais não têm custo extra.

### Opções do Tripo H3.5 {#tripo-h3-5-options}

O Tripo H3.5 custa o mesmo para entrada de texto e de imagem:

| Texturas | Créditos por malha |
| - | - |
| Sem texturas: `texture: false` e `pbr: false` | 30 |
| Texturas padrão: `textureQuality: "standard"` | 40 |
| Texturas detalhadas: `textureQuality: "detailed"` | 50 |
| Texturas extremas: `textureQuality: "extreme"` | 60 |

A geometria detalhada (`geometryQuality: "detailed"`) soma 15 créditos. Como no H3.1, `texture` e `pbr` têm `true` como padrão, e a qualidade de textura não é cobrada quando ambos estão desativados. `faceLimit`, `autoSize`, `upscale` e vistas de referência adicionais não alteram o preço.

Solicitações padrão custam **40 créditos (US$ 0,40)**. Texturas extremas com geometria detalhada têm o maior custo: 75 créditos (US$ 0,75).

### Opções do Hunyuan 3D 3.1 Pro {#hunyuan-3d-3-1-pro-options}

| Opção | Créditos adicionais |
| - | - |
| Materiais PBR: `enablePbr: true` | 15 |
| Mais de uma imagem de referência | 15 no total, não por imagem |
| `faceCount` diferente de 500.000 | 15 |

O padrão é `generateType: "Normal"`, `enablePbr: false` e `faceCount: 500000`. A saída só com geometria (`generateType: "Geometry"`) tem o mesmo preço base e não pode usar PBR. As cobranças são somadas e arredondadas uma vez para um crédito inteiro: a base de 37,5 créditos vira **38 créditos (US$ 0,38)**, ou **83 créditos (US$ 0,83)** com os três extras.

## Preços de geração de imagem {#image-generation-pricing}

| Modelo | Preços |
| - | - |
| `gen4_image` | 5 créditos por imagem 720p, 8 créditos por imagem 1080p |
| `gen4_image_turbo` | 2 créditos por imagem, em qualquer resolução |
| `muse_image` | 1 crédito por imagem, em qualquer resolução |
| `muse_image_2` | 1 crédito por imagem, multiplicado por `outputCount`; imagens de referência não têm custo adicional |
| `grok_imagine_image_2` | 4–8 créditos por imagem, conforme a qualidade e a resolução, mais 1 crédito por imagem de referência ([detalhes](#grok-imagine-image-2)) |
| `krea_image_3` | 6 créditos por imagem, em qualquer proporção, modo de raciocínio ou variante. Imagens de referência não têm custo adicional |
| `minimax_h3_image` | 3–18 créditos por imagem, ou 4–27 com `highspeed: true`, conforme a resolução e o número de referências ([detalhes](#minimax-h3-image)) |
| `seedream5.5` | 2 créditos por imagem 1K ou 1.5K, 4 créditos por imagem 2K, mais 0,8 crédito por imagem de referência ([detalhes](#seedream-5-5)) |
| `seedream5.5_layers` | 2 créditos por imagem 1K ou 1.5K, 4 créditos por imagem 2K ou auto, para a imagem base e cada camada ([detalhes](#seedream-5-5-layers)) |
| `seedream5_pro` | 5 créditos por imagem 1K, 9 créditos por imagem 2K |
| `seedream5_pro_layers` | 3 créditos por imagem 1K ou 1.5K, 5 créditos por imagem 2K ou auto, para a imagem base e cada camada ([detalhes](#seedream-5-pro-layers)) |
| `seedream5_lite` | 4 créditos por imagem, em qualquer resolução |
| `seedream5_flash` | 2 créditos por imagem, em qualquer resolução |
| `gemini_image3_pro` | 20 créditos por imagem 1K ou 2K, 40 créditos por imagem 4K |
| `gemini_image3.1_flash` | 5 créditos por imagem 512px, 7 créditos por imagem 1K, 11 créditos por imagem 2K, 16 créditos por imagem 4K |
| `gemini_image3.1_flash_lite` | 4 créditos por imagem 1K |
| `nano_banana_3` | 4 créditos por imagem 1K, 6 créditos por imagem 2K, 12 créditos por imagem 4K, 35 créditos por imagem 8K. Edições com máscara são cobradas pelo preço de 1K; designs em SVG, a 24 créditos cada |
| `nano_banana_3_layers` | 24 créditos por decomposição, não importa quantas camadas ela retorne |
| `nano_banana_2.1` | 4 créditos por imagem 1K, 6 créditos por imagem 2K, 12 créditos por imagem 4K |
| `ideogram_4_5` | 1–25 créditos por imagem, conforme a qualidade ([detalhes](#ideogram-4-5-and-4-0)) |
| `ideogram_4_0` | 4–11 créditos por imagem, conforme a qualidade ([detalhes](#ideogram-4-5-and-4-0)) |
| `ideogram_vector` | 11–35 créditos por SVG, conforme o endpoint, a qualidade e as referências ([detalhes](#ideogram-vector)) |
| `gpt_image_2` | 1–41 créditos por imagem, conforme a qualidade e a resolução ([detalhes](#gpt-image-2)) |
| `gpt_image_2_6_flare` | 2–19 créditos por imagem PNG, JPEG ou WebP, mais 1 crédito por imagem de referência; GIF e SVG têm preços à parte ([detalhes](#gpt-image-2-6-flare-and-sunburst)) |
| `gpt_image_2_6_sunburst` | 2–19 créditos por imagem PNG, JPEG ou WebP, mais 1 crédito por imagem de referência; GIF e SVG têm preços à parte ([detalhes](#gpt-image-2-6-flare-and-sunburst)) |
| `gpt_image_2_5_flare` | 1–75 créditos por imagem, conforme a qualidade, a resolução e a proporção, mais 1 crédito por imagem de referência ([detalhes](#gpt-image-2-5-flare-and-sunburst)) |
| `gpt_image_2_5_sunburst` | 1–75 créditos por imagem, conforme a qualidade, a resolução e a proporção, mais 1 crédito por imagem de referência ([detalhes](#gpt-image-2-5-flare-and-sunburst)) |
| `bria_fibo_1_5` | 5 créditos por imagem 1MP, 10 créditos por imagem 4MP |
| `bria_fibo_edit_1_5` | 5 créditos por imagem |
| `gemini_2.5_flash` | 5 créditos por imagem, em qualquer resolução |

### Grok Imagine Image 2 {#grok-imagine-image-2}

O `grok_imagine_image_2` é cobrado como `outputCount × perImage + referenceCount × 1`. Cada imagem de referência custa 1 crédito, cobrado uma vez por solicitação, e não por imagem de saída: por exemplo, quatro imagens 1K `medium` com duas referências dão `4 × 6 + 2` = 26 créditos. A qualidade padrão é `medium`; qualquer valor diferente de `low` (inclusive `quality` omitido) é cobrado como `medium`. `auto_1k` e `auto_2k` são cobrados nas faixas de 1K e 2K. Uma geração 1K simples custa 6 créditos (a cobrança mínima). Com `outputCount` limitado a 4 e referências a 3, o máximo por solicitação é de 35 créditos.

| Qualidade | 1K (incl. `auto_1k`) | 2K (incl. `auto_2k`) |
| - | - | - |
| `low` | 4 | 6 |
| `medium` | 6 | 8 |

### MiniMax H3 Image {#minimax-h3-image}

O `minimax_h3_image` é cobrado como `outputCount` vezes os créditos por imagem abaixo. `auto_1k`, `auto_2k` e `auto_4k` usam as colunas 1K, 2K e 4K. `highspeed` tem false como padrão. A tarifa de cada imagem gerada depende de quantas imagens de referência a solicitação tem, e adicionar uma referência nem sempre a altera. Por exemplo, uma imagem 2K Highspeed com 4 imagens de referência custa 7 créditos, e quatro imagens 4K só com texto custam 28 créditos. A [calculadora de custos](https://docs.dev.runwayml.com/guides/pricing#cost-calculator) faz essa conta para qualquer solicitação.

| Referências | 1K | 2K | 4K | 1K Highspeed | 2K Highspeed | 4K Highspeed |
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

O `seedream5.5` é cobrado como `outputCount × (perImage + referenceCount × 0.8)`, arredondado para um crédito inteiro por solicitação. `auto_1k`, `auto_1.5k` e `auto_2k` são cobrados pelas tarifas de 1K, 1.5K e 2K. Por exemplo, quatro imagens 2K com duas imagens de referência dão `4 × (4 + 1.6)` = 22,4, cobrados como 23 créditos.

### Seedream 5.5 Layers {#seedream-5-5-layers}

O `seedream5.5_layers` é cobrado por imagem retornada, contando a imagem base e cada camada, mais 0,8 crédito pela imagem original, arredondado para um crédito inteiro. Uma decomposição reserva créditos para `maxImages` (padrão 30) e depois é ajustada às imagens retornadas. Com o padrão, reserva 61 créditos em 1K ou 1.5K e 121 créditos em 2K ou auto. Por exemplo, uma decomposição 2K que retorna uma imagem base e 8 camadas custa 37 créditos. A tarefa precisa de créditos suficientes para a reserva inteira para começar, então reduza `maxImages` para reservar menos.

### Seedream 5 Pro Layers {#seedream-5-pro-layers}

O `seedream5_pro_layers` é cobrado por imagem retornada, contando a imagem base e cada camada. Uma decomposição retorna no máximo 17 imagens (uma imagem base mais 16 camadas), então reserva 51 créditos em 1K ou 1.5K e 85 créditos em 2K ou auto e depois é ajustada às imagens retornadas. Por exemplo, uma decomposição 2K que retorna uma imagem base e 8 camadas custa 45 créditos. A tarefa precisa de créditos suficientes para a reserva inteira para começar.

### Ideogram 4.5 e 4.0 {#ideogram-4-5-and-4-0}

O `ideogram_4_5` e o `ideogram_4_0` são cobrados como créditos por imagem × `outputCount`, em qualquer resolução. O `ideogram_4_5` usa `medium` por padrão ao gerar a partir de imagens de referência e `high` nos demais casos, inclusive com `preciseEdit`; `very_low` exige imagens de referência e não está disponível com `preciseEdit`. O `ideogram_4_0` usa `medium` por padrão. Por exemplo, quatro imagens `medium` no `ideogram_4_5` custam 32 créditos.

| Qualidade | `ideogram_4_5` | `ideogram_4_0` |
| - | - | - |
| `very_low` | 1 | — |
| `low` | 4 | 4 |
| `medium` | 8 | 7 |
| `high` | 25 | 11 |

### Ideogram Vector {#ideogram-vector}

O `ideogram_vector` retorna um SVG por solicitação. Em texto para imagem, é cobrado conforme `quality`, que tem `medium` como padrão. `high` custa mais quando a solicitação inclui imagens de referência. Converter uma imagem em `POST /v1/image_to_vector` custa 11 créditos, com qualquer `vectorizationMode`.

| Solicitação | `ideogram_vector` |
| - | - |
| Texto para imagem, `low` | 14 |
| Texto para imagem, `medium` | 17 |
| Texto para imagem, `high` | 22 |
| Texto para imagem, `high` com imagens de referência | 35 |
| Imagem para vetor | 11 |

### GPT Image 2 {#gpt-image-2}

O `gpt_image_2` é cobrado como créditos por imagem × `outputCount`. A resolução `auto` é cobrada na faixa de 4K. A qualidade padrão é `high`. Por exemplo, quatro imagens 1K `medium` custam 20 créditos.

| Qualidade | 1K / 2K | 4K (incl. `auto`) |
| - | - | - |
| `low` | 1 | 2 |
| `medium` | 5 | 11 |
| `high` | 20 | 41 |
| `auto` | 20 | 41 |

### GPT Image 2.6 Flare e Sunburst {#gpt-image-2-6-flare-and-sunburst}

Em PNG, JPEG e WebP, o `gpt_image_2_6_flare` e o `gpt_image_2_6_sunburst` são cobrados conforme as tabelas abaixo, nas mesmas resoluções do [GPT Image 2.5](#gpt-image-2-5-flare-and-sunburst). `high` custa o mesmo que no GPT Image 2.5, e `low` e `medium` custam mais. `xhigh` e `max` não são aceitos. Os dois modelos usam por padrão `quality: "high"` e `reasoningEffort: "high"`. O esforço de raciocínio não altera o preço. As saídas `png`, `jpeg` e `webp` custam o mesmo. Valem as cobranças de referência e o ajuste de `auto` do GPT Image 2.5, com `outputCount` de 1–10 (padrão 1) e mínimo de 2 créditos por imagem. Com `ratio: "auto"`, a solicitação é cobrada antecipadamente em 9 créditos em `low`, 16 em `medium` e 19 em `high`. Por exemplo, um PNG quadrado 1K `high` com uma imagem de referência custa 12 créditos.

**1K**

| Qualidade | 1:1 | 4:5, 5:4 | 3:4, 4:3 | 2:3, 3:2 | 9:16, 16:9 | 21:9 |
| - | - | - | - | - | - | - |
| `low` | 5 | 4 | 4 | 3 | 2 | 2 |
| `medium` | 9 | 6 | 6 | 5 | 4 | 3 |
| `high` | 11 | 8 | 7 | 6 | 5 | 4 |

**2K**

| Qualidade | 1:1 | 4:5, 5:4 | 3:4, 4:3 | 2:3, 3:2 | 9:16, 16:9 | 21:9 |
| - | - | - | - | - | - | - |
| `low` | 8 | 5 | 5 | 4 | 3 | 3 |
| `medium` | 13 | 9 | 8 | 7 | 5 | 4 |
| `high` | 16 | 11 | 10 | 8 | 6 | 5 |

**4K**

| Qualidade | 1:1 | 4:5, 5:4 | 3:4, 4:3 | 2:3, 3:2 | 9:16, 16:9 | 21:9 |
| - | - | - | - | - | - | - |
| `low` | 9 | 8 | 7 | 6 | 5 | 4 |
| `medium` | 16 | 13 | 12 | 11 | 9 | 6 |
| `high` | 19 | 15 | 14 | 13 | 11 | 7 |

**A saída em GIF** tem preço por animação, conforme `quality` e `frameCount` (padrão 9). `frameDurationMs` não altera o preço. Multiplique o valor da tabela por `outputCount`.

| Quadros | `low` | `medium` | `high` |
| - | - | - | - |
| 2–8 | 2 | 4 | 4 |
| 9–12 | 4 | 7 | 8 |
| 13–16 | 6 | 10 | 12 |

**A saída em SVG** usa os preços de PNG acima mais uma cobrança de criação de 50 créditos por saída. Com `ratio: "auto"`, a parte da imagem segue as mesmas regras de depósito e ajuste; a cobrança de 50 créditos permanece. GIF e SVG não aceitam imagens de referência.

### GPT Image 2.5 Flare e Sunburst {#gpt-image-2-5-flare-and-sunburst}

O `gpt_image_2_5_flare` e o `gpt_image_2_5_sunburst` são cobrados conforme as tabelas abaixo, como (créditos por imagem + 1 crédito por imagem de referência) × `outputCount`: as imagens de referência são cobradas uma vez por imagem gerada, não por solicitação. O preço por imagem depende da qualidade, da faixa de resolução e da proporção em `ratio`: imagens quadradas custam mais, e as mais largas ou altas custam menos. Com `ratio: "auto"`, a solicitação é cobrada antecipadamente pelo preço quadrado em 4K e depois ajustada ao preço quadrado da faixa em que a imagem foi gerada. A qualidade padrão é `high`. Por exemplo, uma imagem 2K `high` 16:9 com duas imagens de referência custa 8 créditos.

**1K** (1:1: `1920:1920`; 4:5, 5:4: `1536:1920`, `1920:1536`; 3:4, 4:3: `1440:1920`, `1920:1440`; 2:3, 3:2: `1280:1920`, `1920:1280`; 9:16, 16:9: `1088:1920`, `1920:1088`; 21:9: `2048:880`)

| Qualidade | 1:1 | 4:5, 5:4 | 3:4, 4:3 | 2:3, 3:2 | 9:16, 16:9 | 21:9 |
| - | - | - | - | - | - | - |
| `low` | 2 | 1 | 1 | 1 | 1 | 1 |
| `medium` | 3 | 2 | 2 | 2 | 2 | 1 |
| `high` | 11 | 8 | 7 | 6 | 5 | 4 |
| `xhigh` | 19 | 13 | 12 | 10 | 8 | 6 |
| `max` | 42 | 29 | 26 | 22 | 17 | 12 |

**2K** (1:1: `2560:2560`; 4:5, 5:4: `2048:2560`, `2560:2048`; 3:4, 4:3: `1920:2560`, `2560:1920`; 2:3, 3:2: `1712:2560`, `2560:1712`; 9:16, 16:9: `1440:2560`, `2560:1440`; 21:9: `2912:1248`)

| Qualidade | 1:1 | 4:5, 5:4 | 3:4, 4:3 | 2:3, 3:2 | 9:16, 16:9 | 21:9 |
| - | - | - | - | - | - | - |
| `low` | 2 | 2 | 2 | 1 | 1 | 1 |
| `medium` | 4 | 3 | 3 | 2 | 2 | 2 |
| `high` | 16 | 11 | 10 | 8 | 6 | 5 |
| `xhigh` | 28 | 19 | 17 | 14 | 11 | 8 |
| `max` | 63 | 43 | 38 | 31 | 24 | 18 |

**4K** (1:1: `2880:2880`; 4:5, 5:4: `2560:3200`, `3200:2560`; 3:4, 4:3: `2448:3264`, `3264:2448`; 2:3, 3:2: `2336:3504`, `3504:2336`; 9:16, 16:9: `2160:3840`, `3840:2160`; 21:9: `3840:1648`)

| Qualidade | 1:1 | 4:5, 5:4 | 3:4, 4:3 | 2:3, 3:2 | 9:16, 16:9 | 21:9 |
| - | - | - | - | - | - | - |
| `low` | 3 | 2 | 2 | 2 | 2 | 1 |
| `medium` | 5 | 4 | 4 | 4 | 3 | 2 |
| `high` | 19 | 15 | 14 | 13 | 11 | 7 |
| `xhigh` | 34 | 27 | 25 | 23 | 19 | 12 |
| `max` | 75 | 60 | 55 | 50 | 43 | 26 |

## Preços de upscale de imagem {#image-upscale-pricing}

| Modelo | Preços |
| - | - |
| `magnific_precision_upscaler_v2` | 25 créditos por imagem, ou 150 créditos quando a saída passa de 4096px |
| `nano_banana_3_upscale` | 6 créditos por imagem 2K, 12 créditos por imagem 4K, 35 créditos por imagem 8K |

## Preços de upscale de vídeo {#video-upscale-pricing}

O `magnific_video_upscaler_creative` é cobrado por quadro de saída, não por segundo de vídeo. Créditos = `ceil(USD / 0.01)`, em que `USD = rate × fps × duration_seconds`. Mínimo de 1 crédito por geração. Com `fpsBoost` ativado, o número de quadros de saída pode diferir do de entrada e afetar o custo. A conversão da taxa de quadros no mesmo endpoint é cobrada à parte: veja os [preços do Enhance Frame Rate](#enhance-frame-rate-pricing).

| Resolução | USD por quadro | Exemplo (10 s a 30fps) |
| - | - | - |
| `720p`, `1k` | $0.007 | 210 créditos |
| `2k` | $0.009 | 270 créditos |
| `4k` | $0.012 | 360 créditos |

## Preços do Enhance Frame Rate {#enhance-frame-rate-pricing}

O Enhance Frame Rate (`enhance_frame_rate`) converte um vídeo para a taxa de quadros desejada em `POST /v1/video_upscale`. Cobrado por segundo de entrada.

| Modelo | Preços |
| - | - |
| `enhance_frame_rate` | 1 crédito a cada 2 segundos |

## Preços de conversão de SDR para HDR {#sdr-to-hdr-pricing}

O Ruby (`ruby`) converte vídeo SDR em HDR verdadeiro em `POST /v1/video_to_hdr`. Cobrado por segundo de saída, na resolução do próprio original.

| Modelo | Preços |
| - | - |
| `ruby` | 20 créditos por segundo; 40 créditos por segundo quando o original passa de 4 megapixels (aproximadamente 4K) |

## Preços de geração de áudio {#audio-generation-pricing}

| Modelo | Preços |
| - | - |
| `fish_s2_1_pro` | 4 créditos por 1.000 caracteres (1 crédito a cada 250), arredondado para um crédito inteiro por solicitação (mínimo de 1 crédito) |
| `fish_drama_3` | 4 créditos por 1.000 caracteres (1 crédito a cada 250), arredondado para um crédito inteiro por solicitação (mínimo de 1 crédito) |
| `ace_music_v1` | 12 créditos por música |
| `mirelo_sfx_2_1` | 2 créditos por segundo de áudio por variante, arredondado para o próximo crédito (mínimo de 1 crédito) |
| `seed_audio` | 0,25 créditos por segundo (mínimo de 5 créditos por geração) |
| `eleven_v4` | 2,2 créditos por 1.000 caracteres até 12 de outubro de 2026 PT, depois 5 créditos por 1.000 caracteres (mínimo de 1 crédito) |
| `eleven_v4_turbo` | 3 créditos por 1.000 caracteres (mínimo de 1 crédito) |
| `eleven_v3` | 1 crédito a cada 50 caracteres (mínimo de 1 crédito) |
| `eleven_multilingual_v2` | 1 crédito a cada 50 caracteres |
| `eleven_text_to_sound_v2` | 1 crédito por segundo de áudio solicitado, arredondado para cima (mínimo de 1 crédito). Sem `duration`, é retido um depósito de 30 créditos, e os segundos não usados são reembolsados após a geração |
| `eleven_music_v2_5` | 196 créditos a cada 10 minutos de duração solicitada (cerca de 0,33 crédito por segundo), arredondado para o próximo crédito (mínimo de 1 crédito) |
| `mirelo_sfx_2_0` | 2 créditos por segundo de áudio por variante, arredondado para o próximo crédito (mínimo de 1 crédito) |
| `eleven_voice_isolation` | 1 crédito a cada 6 s de áudio |
| `eleven_voice_dubbing` | 1 crédito a cada 2 s de áudio |
| `eleven_multilingual_sts_v2` | 1 crédito a cada 3 s de áudio |

## Preços em tempo real {#real-time-pricing}

| Modelo | Preços |
| - | - |
| `gwm1_avatars` (sessões em tempo real) | 2 créditos no início e depois 2 créditos a cada 6 segundos |
| `gwm1_avatars` (vídeos de avatar, `POST /v1/avatar_videos`) | 1 crédito a cada 3 segundos de vídeo. Roteiros em texto somam 1 crédito a cada 50 caracteres, arredondado para cima, pela geração de fala (mínimo de 2 créditos por vídeo) |

## Preços das receitas {#recipe-pricing}

| Recipe | Preços |
| - | - |
| `product_ad` | 720p: 200 créditos por um vídeo de 4 segundos, mais 36 créditos por segundo adicional. 1080p: 216 créditos por um vídeo de 4 segundos, mais 40 créditos por segundo adicional. (mínimo de 4 segundos, máximo de 15 segundos por geração) |
| `product_swap` | 720p: 212 créditos por um vídeo de 4 segundos, mais 36 créditos por segundo adicional. 1080p: 228 créditos por um vídeo de 4 segundos, mais 40 créditos por segundo adicional. (mínimo de 4 segundos, máximo de 15 segundos por geração) |
| `product_ugc` | 720p: 192 créditos por um vídeo de 4 segundos, mais 36 créditos por segundo adicional. 1080p: 208 créditos por um vídeo de 4 segundos, mais 40 créditos por segundo adicional. (mínimo de 4 segundos, máximo de 15 segundos por geração) |
| `multi_shot_video` | 720p: 13 créditos por segundo de vídeo. 1080p: 17 créditos por segundo de vídeo. (mínimo de 5 segundos, máximo de 15 segundos por geração) |
| `ad_localization` | 21 créditos por imagem localized |
| `marketing_stock_image` | 8 créditos por chamada pelo processamento do prompt, mais 1–20 créditos por imagem gerada conforme `quality` (mesmas faixas 1K/2K dos [preços de geração de imagem](#image-generation-pricing)) × `outputCount`. Padrão (`outputCount: 4`, `quality: high`): **88 créditos** no total. |
| `product_campaign_image` | 36 créditos por imagem 1080p (4 imagens geradas por chamada) |
