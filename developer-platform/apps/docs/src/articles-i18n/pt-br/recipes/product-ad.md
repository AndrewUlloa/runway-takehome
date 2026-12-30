---
outdated: true
title: Product Ad
summary: Transforme fotos de um produto em um anúncio em vídeo de 4 a 15 segundos.
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: Prepare suas fotos
  - /recipes/product-campaign-image: Imagens estáticas do mesmo produto
  - /recipes/product-ugc: Uma pessoa apresenta o produto
---

```facts
Custo: A partir de US$ 2,00
Cria: Um vídeo
Você envia: De 1 a 10 fotos
Versão: `2026-07`
```

::playground

## O que você recebe {#what-you-get}

Um vídeo curto com seu produto como tema. A receita estuda as fotos, planeja as tomadas e as filma.

::result Imagem provisória, não feita com esta receita

## Escolha suas entradas {#choose-your-inputs}

```fields
productImages | array | required | De uma a dez fotos do produto. A primeira é a que mais importa.
version | string | required | `2026-07`, `2026-06` ou `unsafe-latest`.
styleImages | array | optional | Até quatro imagens que mostrem a luz, as cores e o clima que você quer.
productInfo | string | optional | O que é o produto, em até 2.500 caracteres.
userConcept | string | optional | A cena, a câmera e a história, em até 3.500 caracteres.
ratio | string | optional | 720p: `1280:720`, `720:1280`, `960:960` ou `834:1112`. 1080p: `1920:1080`, `1080:1920`, `1440:1440` ou `1248:1664`.
duration | integer | optional | De 4 a 15 segundos. São 10 se você não informar.
audio | boolean | optional | Adiciona som. Fica desligado se você não informar.
```

## Execute {#run-it}

::sample product-ad

## Consiga um resultado melhor {#get-a-better-result}

- Envie fotos da frente, do verso e das laterais, para o produto ficar certo em todos os ângulos.
- Deixe as fotos mostrarem o produto. Use `userConcept` para a cena em volta dele.

## Quanto custa {#what-it-costs}

| Tamanho | Primeiros 4 segundos | Cada segundo depois | 10 segundos |
| --- | --- | --- | --- |
| 720p | 200 créditos | 36 créditos | 416 créditos, ou US$ 4,16 |
| 1080p | 216 créditos | 40 créditos | 456 créditos, ou US$ 4,56 |
