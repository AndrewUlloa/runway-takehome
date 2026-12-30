---
outdated: true
title: Marketing Stock Image
summary: Descreva uma campanha e receba até quatro imagens para ela, com seu logo como guia, se tiver um.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-campaign-image: Mantenha um produto real na imagem
  - /guides/image: Escolha o modelo você mesmo
  - /guides/pricing: Compare o preço de imagens avulsas
---

```facts
Custo: A partir de US$ 0,09
Cria: De 1 a 4 imagens
Você envia: Um briefing
Versão: `2026-06`
```

::playground

## O que você recebe {#what-you-get}

Imagens prontas para uma página, um anúncio ou um post. Você recebe quatro em alta qualidade, a menos que peça outra coisa.

## Escolha suas entradas {#choose-your-inputs}

```fields
prompt | string | required | Quem e o que mostrar, onde a imagem vai aparecer e o clima, em até 3.500 caracteres.
version | string | required | `2026-06` ou `unsafe-latest`.
referenceImage | object | optional | Seu logo, para orientar o visual.
outputCount | integer | optional | De 1 a 4 imagens. São 4 se você não informar.
quality | string | optional | `low`, `medium` ou `high`. É `high` se você não informar.
```

## Execute {#run-it}

::sample marketing-stock-image

## Teste ideias gastando menos {#try-ideas-for-less}

Peça uma imagem por vez em qualidade menor até gostar do briefing. Depois rode de novo em `high`.

::sample stock-image-single

## Consiga um resultado melhor {#get-a-better-result}

- Diga onde o texto vai ficar, como "espaço vazio à esquerda".
- Informe o público e o canal, não só o assunto.

## Quanto custa {#what-it-costs}

Cada chamada custa 8 créditos, mais um preço por imagem.

| Qualidade | Cada imagem | Uma imagem | Quatro imagens | Tempo para uma |
| --- | --- | --- | --- | --- |
| `low` | 1 crédito | US$ 0,09 | US$ 0,12 | Cerca de 45 segundos |
| `medium` | 5 créditos | US$ 0,13 | US$ 0,28 | Cerca de 75 segundos |
| `high` | 20 créditos | US$ 0,28 | US$ 0,88 | Cerca de 3 minutos |

Mais imagens demoram mais, porque a receita cria cada uma separadamente.
