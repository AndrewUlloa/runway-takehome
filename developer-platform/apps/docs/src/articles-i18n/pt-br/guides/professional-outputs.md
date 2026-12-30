---
title: Saídas profissionais
summary: Gere em HDR com o Gen-4.5 ou o HappyWan Prime, escolha formatos de pipeline com o Gen-4.5 e o Aleph 2.0, ou faça upscale, mude a taxa de quadros e converta SDR em HDR em um vídeo existente.
type: reference
updated: 2026-12-30
related:
  - /guides/upscale-hdr: Converta um vídeo que você já tem
  - /guides/pricing#professional-and-hdr-output-formats: Quanto cada formato acrescenta
  - /assets/outputs: Como baixar os arquivos
---

O trabalho profissional de cinema e vídeo costuma especificar resolução, taxa de quadros e/ou tratamento de cor além do que o clipe gerado já tem. Muitas vezes o pipeline também precisa de um contêiner que possa abrir diretamente, como ProRes ou uma sequência de PNG.

O Runway Dev cobre os dois casos: o [Gen-4.5](/models/gen4.5) e o [Aleph 2.0](/models/aleph2) geram esses formatos nativamente. Além disso, temos modelos de pós-produção que fazem upscale, mudam a taxa de quadros ou convertem SDR em HDR em um vídeo que você já tem.

## Contêineres para edição {#editorial-containers}

O [Gen-4.5](/models/gen4.5) e o [Aleph 2.0](/models/aleph2) podem entregar ProRes, uma sequência de PNG ou o `.mp4` H.264 padrão na solicitação de geração. Esses arquivos permanecem em faixa dinâmica padrão. O [HDR](#generate-hdr-video) é uma entrega separada.

Para gerar saídas nesses formatos, basta especificar um `outputFormat` na solicitação:

| `outputFormat` | Entrega |
| - | - |
| `mp4` (padrão) | H.264 `.mp4` |
| `prores` | ProRes `.mov` |
| `png_sequence` | `.zip` de quadros PNG (mais um `.wav` separado quando a saída tem áudio) |

Para `prores`, você pode definir `proresProfile` (`422 Proxy`, `422 LT`, `422`, `422 HQ`, `4444` ou `4444 XQ`; padrão `4444`).

Os mesmos dois modelos também podem entregar SDR Rec.709 de 10 bits quando o tratamento de cor exige mais precisão que o H.264 de 8 bits. Esse arquivo continua sendo SDR.

| `outputFormat` | Entrega | Modelos |
| - | - | - |
| `sdr_rec709_10bit` | HEVC Main 10, Rec.709 `.mp4` | Gen-4.5, Aleph 2.0 |

`prores` e `png_sequence` somam 5 créditos por segundo. O SDR de 10 bits usa o acréscimo por segundo mais alto. Veja os [preços](/guides/pricing#professional-and-hdr-output-formats).

O [Seedance 2.5](/models/seedance2_5) pode entregar um `.mov` em vez do `.mp4` padrão: defina `outputFormat: "mov"` em texto para vídeo, imagem para vídeo ou vídeo para vídeo. Ele mantém maior precisão de cor para tratamento e composição e custa o mesmo que `mp4`. As [prévias em rascunho](/models/seedance2_5#seedance-2-5-draft-mode) são só em `.mp4`.

O [Seedance 2.0](/models/seedance2), o Seedance 2.0 Fast e o Seedance 2.0 Mini usam taxa de bits padrão. Defina `bitrate: "high"` para manter mais detalhes com menos artefatos de compressão, em um arquivo maior. As duas opções custam o mesmo.

## Gerar vídeo em HDR {#generate-hdr-video}

O HDR (alta faixa dinâmica) armazena uma faixa de brilho mais ampla que a faixa dinâmica padrão (SDR). As altas luzes mantêm detalhes que um arquivo SDR cortaria, como pedem as especificações de reprodução em HDR, transmissão e cinema. Um `.mp4` H.264 padrão é SDR e não comporta essa faixa.

O [Gen-4.5](/models/gen4.5) pode gerar HDR nativamente. Defina `outputFormat` com um dos valores de HDR abaixo.

O [Ruby](/models/ruby) converte qualquer vídeo SDR, inclusive uma edição do Aleph, em HDR em [`POST /v1/video_to_hdr`](/api/video-to-hdr). As entradas devem ser SDR, ter no máximo 30 segundos e até 4K.

### 4K nativo em SDR e HDR com o HappyWan Prime {#native-4k-sdr-and-hdr-with-happywan-prime}

O [HappyWan Prime](/models/happywan_prime#happywan-prime-4k-output) usa `dynamicRange` em vez de `outputFormat`. Escolha um `ratio` 4K e defina `dynamicRange` como `"hdr"` para HDR. Omita-o ou use `"sdr"` para SDR. Os dois retornam diretamente um [MP4 HEVC de 10 bits](/assets/outputs#happywan-prime-4k-video), sem etapa de upscale ou conversão. As [tarifas de 4K](/guides/pricing#video-generation-pricing) incluem a faixa dinâmica escolhida.

### HDR e alta profundidade de bits (somente Gen-4.5) {#hdr-and-high-bit-depth-gen-4-5-only}

As saídas HDR do Gen-4.5 são renderizações HDR verdadeiras, tratadas em BT.2020 com metadados HDR10 medidos.

| `outputFormat` | Entrega |
| - | - |
| `hdr10` | HEVC Main 10, BT.2020 + PQ `.mp4` |
| `hlg` | HEVC Main 10, BT.2020 + HLG `.mp4` |
| `hdr_pq_12bit_master` | `.mov` de 12 bits 4:4:4 BT.2020 + PQ (sem perdas) |
| `hdr_prores` | BT.2020 + PQ ProRes `.mov` |
| `hdr_png_sequence` | `.zip` de quadros PNG de 16 bits + arquivo auxiliar de colorimetria (mais um `.wav` separado quando a saída tem áudio) |
| `hdr_exr_sequence` | `.zip` de quadros OpenEXR em meia precisão como luz linear BT.2020 (1.0 = 100 nits) + arquivo auxiliar de colorimetria (mais um `.wav` separado quando a saída tem áudio) |
| `hdr_exr_acescg_sequence_1_3` | A entrega em EXR como ACEScg referenciado à cena para pipelines ACES 1.3: lida com a transformação de entrada padrão `ACES - ACEScg` |
| `hdr_exr_acescg_sequence_2_0` | A mesma entrega em ACEScg referenciado à cena para pipelines ACES 2.0 (invertida pelo ACES 2.0 Output Transform) |

Para `hdr_prores`, `proresProfile` aceita `422`, `422 HQ` ou `4444` (padrão `422 HQ`). Em `/v1/video_to_hdr`, originais com canal alfa são entregues como `4444`, qualquer que seja `proresProfile`.

Os EXRs em ACEScg são referenciados à cena: a imagem entregue é invertida pelo ACES 1.3 Output Transform (Rec.2100 PQ, 1000 nits). Assim, ler os quadros com a transformação de entrada padrão `ACES - ACEScg` e exibi-los no seu pipeline ACES reproduz a imagem entregue, sem mudar o nó Read. O arquivo auxiliar `colorimetry.json` informa a versão do ACES e a transformação invertida.

Estes formatos usam o acréscimo por segundo mais alto: veja os [preços](/guides/pricing#professional-and-hdr-output-formats).

## Aumente a resolução e a taxa de quadros {#upscale-resolution-and-frame-rate}

Um clipe que você já tem ainda pode não atingir a resolução ou a taxa de quadros exigida por uma timeline, especificação de transmissão ou destino de reprodução.

* **Resolução mais alta.** O [Magnific Video Upscaler](/models/magnific_video_upscaler_creative) eleva o vídeo a 4K. As entradas podem ter no máximo 30 segundos. A especificação completa está na [referência de upscale de vídeo](/api/video-upscale).
* **Uma taxa de quadros definida.** O [Enhance Frame Rate](/models/enhance_frame_rate) ajusta o clipe, inclusive para taxas drop-frame. As entradas podem ter no máximo 300 segundos. A especificação completa está na [referência de upscale de vídeo](/api/video-upscale).
