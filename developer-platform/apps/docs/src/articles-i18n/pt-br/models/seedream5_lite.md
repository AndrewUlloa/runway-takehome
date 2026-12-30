---
outdated: true
title: Seedream 5.0 Lite
summary: Imagens a partir de texto ou de até 14 referências.
type: model
makes: image
added: 2026-07-10
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `seedream5_lite`
Preço: US$ 0,04 por imagem
Criado por: ByteDance
```

::playground

## O que faz {#what-it-does}

- [Imagens](/guides/image) a partir de um prompt, com ou sem referências.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 4.000 caracteres |
| Imagens de referência | Até 14 |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 2K | `2048:2048`, `2304:1728`, `1728:2304`, `2848:1600`, `1600:2848`, `2496:1664`, `1664:2496`, `3136:1344` |
| 4K | `3072:3072`, `3456:2592`, `2592:3456`, `4096:2304`, `2304:4096`, `3744:2496`, `2496:3744`, `4704:2016` |
| Imagens por requisição | 1 a 4 |
| Arquivos | PNG, JPEG |

## Preço {#price}

| | |
| --- | --- |
| Qualquer tamanho | 4 créditos por imagem, ou US$ 0,04 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | ByteDance. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A ByteDance tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

::sample text-to-image--seedream5_lite
