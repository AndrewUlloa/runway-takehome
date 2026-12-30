---
outdated: true
title: Nano Banana Pro
summary: Imagens em até 4K, com até 14 referências.
type: model
makes: image
added: 2026-04-30
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `gemini_image3_pro`
Preço: A partir de US$ 0,20 por imagem
Criado por: Google
```

::playground

## O que faz {#what-it-does}

- [Imagens](/guides/image) a partir de um prompt, com ou sem referências.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 45.000 caracteres |
| Imagens de referência | Até 14 |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 1K | `1344:768`, `768:1344`, `1024:1024`, `1184:864`, `864:1184`, `1536:672`, `832:1248`, `1248:832`, `896:1152`, `1152:896` |
| 2K | `2048:2048`, `1696:2528`, `2528:1696`, `1792:2400`, `2400:1792`, `1856:2304`, `2304:1856`, `1536:2752`, `2752:1536`, `3168:1344` |
| 4K | `4096:4096`, `3392:5056`, `5056:3392`, `3584:4800`, `4800:3584`, `3712:4608`, `4608:3712`, `3072:5504`, `5504:3072`, `6336:2688` |
| Imagens por requisição | 1 ou 4 |

## Preço {#price}

| | |
| --- | --- |
| 1K e 2K | 20 créditos por imagem, ou US$ 0,20 |
| 4K | 40 créditos por imagem, ou US$ 0,40 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Google. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A Google tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

::sample text-to-image--gemini_image3_pro
