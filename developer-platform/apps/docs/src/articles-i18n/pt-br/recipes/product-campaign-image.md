---
outdated: true
title: Product Campaign Image
summary: Transforme uma foto de produto e um briefing curto em quatro imagens de campanha.
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: Prepare sua foto
  - /recipes/product-ad: Crie um vídeo do produto
  - /recipes/marketing-stock-image: Crie imagens sem um produto
---

```facts
Custo: US$ 1,44
Cria: Quatro imagens
Você envia: Uma foto e um briefing
Versão: `2026-06`
```

::playground

## O que você recebe {#what-you-get}

Quatro imagens em 1080p no estilo que você descreve. O produto continua igual em todas, então é só escolher a melhor.

## Escolha suas entradas {#choose-your-inputs}

```fields
image | object | required | Uma foto do produto que deve aparecer em todas as imagens.
prompt | string | required | O visual, a produção e o clima, em até 3.500 caracteres.
version | string | required | `2026-06` ou `unsafe-latest`.
```

## Execute {#run-it}

::sample product-campaign-image

## Consiga um resultado melhor {#get-a-better-result}

- Use uma foto nítida com fundo simples.
- Cite um estilo, as roupas ou os objetos e um clima. "Bonito e moderno" dá pouco material à receita.

## Quanto custa {#what-it-costs}

Cada imagem custa 36 créditos, e uma chamada sempre cria quatro. São 144 créditos, ou US$ 1,44.
