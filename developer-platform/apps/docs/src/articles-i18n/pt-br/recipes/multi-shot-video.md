---
outdated: true
title: Multi-Shot Video
summary: Crie um vídeo que corta entre tomadas, a partir de uma história ou da sua própria lista de tomadas.
type: recipe
updated: 2026-12-30
related:
  - /guides/video: Crie um vídeo com uma só tomada
  - /recipes/product-ad: Crie um anúncio com fotos do produto
  - /workflows: Monte pipelines mais longos
---

```facts
Custo: US$ 0,13 ou US$ 0,17 por segundo
Cria: Um vídeo
Você envia: Uma história ou uma lista de tomadas
Versão: `2026-06`
```

::playground

## O que você recebe {#what-you-get}

Um vídeo de 5, 10 ou 15 segundos com várias tomadas. `mode` decide quem as planeja.

| | |
| --- | --- |
| `auto` | Você escreve a história. A receita a divide em tomadas. |
| `custom` | Você escreve de três a cinco tomadas. A receita refina cada uma e mantém sua ordem. |

## Escolha suas entradas {#choose-your-inputs}

```fields
mode | string | required | `auto` ou `custom`.
version | string | required | `2026-06` ou `unsafe-latest`.
prompt | string | optional | A história, em até 2.500 caracteres. `auto` precisa dela.
shots | array | optional | De três a cinco tomadas, de que `custom` precisa. Cada uma tem um `prompt` de 3 a 512 caracteres e uma `duration`.
firstFrame | object | optional | Uma imagem para começar o vídeo.
ratio | string | optional | 720p: `1280:720`, `720:1280` ou `960:960`. 1080p: `1920:1080`, `1080:1920` ou `1440:1440`. É `1280:720` se você não informar.
duration | integer | optional | `5`, `10` ou `15` segundos. São 10 se você não informar.
audio | boolean | optional | Adiciona som. Fica ligado se você não informar.
```

## Rode a partir de uma história {#run-it-from-a-story}

::sample multi-shot-video

## Rode a partir das suas tomadas {#run-it-from-your-own-shots}

A soma das durações das tomadas precisa ser igual a `duration`.

::sample multi-shot-custom

## Consiga um resultado melhor {#get-a-better-result}

- Mantenha uma só ideia por tomada.
- Descreva o produto ou o estilo com as mesmas palavras em todas as tomadas, para que combinem.

## Quanto custa {#what-it-costs}

| Tamanho | Cada segundo | 10 segundos |
| --- | --- | --- |
| 720p | 13 créditos | 130 créditos, ou US$ 1,30 |
| 1080p | 17 créditos | 170 créditos, ou US$ 1,70 |
