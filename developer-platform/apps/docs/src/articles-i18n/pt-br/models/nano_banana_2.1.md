---
outdated: true
title: Nano Banana 2.1
summary: Cria e edita imagens de 1K a 4K.
type: model
makes: image
added: 2026-10-06
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `nano_banana_2.1`
Preço: A partir de US$ 0,04 por imagem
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
| 1K | `1024:1024`, `848:1264`, `1264:848`, `896:1200`, `1200:896`, `928:1152`, `1152:928`, `768:1376`, `1376:768`, `1584:672`, `512:2064`, `2064:512`, `352:2928`, `2928:352` |
| 2K | `2048:2048`, `1696:2528`, `2528:1696`, `1792:2400`, `2400:1792`, `1856:2304`, `2304:1856`, `1536:2752`, `2752:1536`, `3168:1344`, `1024:4128`, `4128:1024`, `704:5856`, `5856:704` |
| 4K | `4096:4096`, `3392:5056`, `5056:3392`, `3584:4800`, `4800:3584`, `3712:4608`, `4608:3712`, `3072:5504`, `5504:3072`, `6336:2688`, `2048:8256`, `8256:2048`, `1408:11712`, `11712:1408` |
| Imagens por requisição | 1 a 4 |

## Preço {#price}

| | |
| --- | --- |
| 1K | 4 créditos por imagem, ou US$ 0,04 |
| 2K | 6 créditos por imagem, ou US$ 0,06 |
| 4K | 12 créditos por imagem, ou US$ 0,12 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Google. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A Google tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

::sample text-to-image--nano_banana_2.1
