---
outdated: true
title: Ideogram 4.0
summary: Imagens com letras nítidas, em 2K.
type: model
makes: image
added: 2026-10-12
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `ideogram_4_0`
Preço: A partir de US$ 0,04 por imagem
Criado por: Ideogram
```

::playground

## O que faz {#what-it-does}

- [Imagens](/guides/image) a partir de um prompt, com ou sem referências.

A qualidade é `medium` se você não mudar.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 4.000 caracteres |
| Imagens de referência | Só 1 |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Tamanhos | `2048:2048`, `2560:1440`, `1440:2560`, `2304:1728`, `1728:2304`, `2496:1664`, `1664:2496`, `3072:1280`, `1280:3072` |
| Imagens por requisição | 1 a 4 |

## Preço {#price}

| | |
| --- | --- |
| Qualidade baixa | 4 créditos por imagem, ou US$ 0,04 |
| Média | 7 créditos por imagem, ou US$ 0,07 |
| Alta | 11 créditos por imagem, ou US$ 0,11 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Ideogram. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

::sample text-to-image--ideogram_4_0
