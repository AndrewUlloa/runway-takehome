---
title: GPT Image 2.6 Sunburst
summary: Geração e edição guiada por referências em PNG, JPEG e WebP de até 4K, com controle do esforço de raciocínio e fundos transparentes.
type: model
makes: image
added: 2026-11-05
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `gpt_image_2_6_sunburst`
Preço: A partir de US$ 0,02 por imagem
Criado por: OpenAI
```

::playground

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 32.000 caracteres |
| Imagens de referência | Até 16 |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 1K | `2048:880`, `1920:1088`, `1920:1280`, `1920:1440`, `1920:1536`, `1920:1920`, `1536:1920`, `1440:1920`, `1280:1920`, `1088:1920` |
| 2K | `2912:1248`, `2560:1440`, `2560:1712`, `2560:1920`, `2560:2048`, `2560:2560`, `2048:2560`, `1920:2560`, `1712:2560`, `1440:2560` |
| 4K | `3840:1648`, `3840:2160`, `3504:2336`, `3264:2448`, `3200:2560`, `2880:2880`, `2560:3200`, `2448:3264`, `2336:3504`, `2160:3840` |
| Escolhido para você | `auto` |
| Imagens por requisição | De 1 a 10 |
| Arquivos | PNG, JPEG, WebP, GIF, SVG |

## Preço {#price}

| | |
| --- | --- |
| Qualidade baixa | 2 a 9 créditos por imagem |
| Média | 3 a 16 créditos por imagem |
| Alta | 4 a 19 créditos por imagem |
| Cada referência | 1 crédito |
| GIF | 2 a 12 créditos, conforme a qualidade e os quadros |
| SVG | Mais 50 créditos |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | OpenAI. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A OpenAI tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

::sample text-to-image--gpt_image_2_6_sunburst
