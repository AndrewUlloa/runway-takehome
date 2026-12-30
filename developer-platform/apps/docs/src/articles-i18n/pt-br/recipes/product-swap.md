---
outdated: true
title: Product Swap
summary: Troque o produto de um vídeo e mantenha os movimentos de câmera, a luz e a cena.
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: Escolha um vídeo bom para a troca
  - /recipes/product-ad: Comece com fotos em vez de um vídeo
  - /assets/inputs: Tipos e tamanhos de arquivo
---

```facts
Custo: A partir de US$ 2,12
Cria: Um vídeo
Você envia: Um vídeo e fotos
Versão: `2026-06`
```

::playground

## O que você recebe {#what-you-get}

O mesmo vídeo com seu produto nele. Assim, um bom anúncio pode servir para um catálogo inteiro.

## Escolha suas entradas {#choose-your-inputs}

```fields
referenceVideo | object | required | O vídeo a mudar, com duração de 1,8 a 15 segundos.
originalProductImage | object | required | Uma foto do produto que está no vídeo agora.
newProductImages | array | required | De uma a dez fotos do produto novo. Marque cada `view` como `front`, `side` ou `back`. Deixe `view` de fora se for uma só imagem com todos os ângulos.
version | string | required | `2026-06` ou `unsafe-latest`.
duration | integer | optional | De 4 a 15 segundos. São 10 se você não informar.
resolution | string | optional | `720p` ou `1080p`. É `720p` se você não informar.
audio | boolean | optional | Adiciona som. Fica ligado se você não informar.
```

## Execute {#run-it}

::sample product-swap

## Consiga um resultado melhor {#get-a-better-result}

- Troque por algo parecido. Uma garrafa pode substituir outra, mas uma escova de cabelo não substitui a garrafa de que alguém bebe.
- Envie todos os lados do produto novo que o vídeo mostra.
- Escolha um vídeo em que o produto fique bem visível.

## Quanto custa {#what-it-costs}

| Tamanho | Primeiros 4 segundos | Cada segundo depois | 10 segundos |
| --- | --- | --- | --- |
| 720p | 212 créditos | 36 créditos | 428 créditos, ou US$ 4,28 |
| 1080p | 228 créditos | 40 créditos | 468 créditos, ou US$ 4,68 |
