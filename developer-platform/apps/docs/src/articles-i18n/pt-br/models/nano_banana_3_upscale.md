---
title: Nano Banana 3 Upscale
summary: Aumenta a resolução de uma imagem.
type: model
makes: upscale
updated: 2026-12-30
related:
  - /guides/upscale-hdr: Envie um arquivo e receba um melhor
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `nano_banana_3_upscale`
Preço: A partir de US$ 0,06 por imagem
Criado por: Google
```

::playground

## Nano Banana 3 Upscale {#nano-banana-3-upscale}

O Nano Banana 3 Upscale (`nano_banana_3_upscale`) aumenta a resolução de uma imagem em `POST /v1/image_upscale`. `resolution` define o tamanho da saída: `2k` (o padrão), `4k` ou `8k`. A saída mantém a proporção da entrada.

A entrada precisa ser menor que o tamanho escolhido. Uma imagem conta como 2K, 4K ou 8K quando a largura vezes a altura chega a 2048 × 2048, 4096 × 4096 ou 8192 × 8192 pixels. Pedir um tamanho que a imagem já tem retorna um erro 400.

::sample nano-banana-upscale

Consulte os [preços](/guides/pricing#image-upscale-pricing).

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Imagem | US$ 0,25 |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Resolução | `2k`, `4k`, `8k` |

## Preço {#price}

| | |
| --- | --- |
| 2K | 6 créditos por imagem, ou US$ 0,06 |
| 4K | 12 créditos por imagem, ou US$ 0,12 |
| 8K | 35 créditos por imagem, ou US$ 0,35 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Google. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A Google tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

::sample image-upscale--nano_banana_3_upscale
