---
outdated: true
title: GPT Image 2
summary: Cria e edita imagens em até 4K.
type: model
makes: image
added: 2026-04-23
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `gpt_image_2`
Preço: A partir de US$ 0,01 por imagem
Criado por: OpenAI
```

::playground

## O que faz {#what-it-does}

- [Imagens](/guides/image) a partir de um prompt, com ou sem referências.

A qualidade é `high` se você não mudar. Com `ratio` definido como `auto`, o preço é o mesmo de 4K.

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
| Imagens por requisição | 1 a 10 |

## Preço {#price}

| | |
| --- | --- |
| Qualidade baixa | 1 crédito por imagem, ou 2 em 4K |
| Média | 5 créditos por imagem, ou 11 em 4K |
| Alta | 20 créditos por imagem, ou 41 em 4K |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | OpenAI. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A OpenAI tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

::sample text-to-image--gpt_image_2
