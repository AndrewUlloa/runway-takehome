---
title: Crie uma imagem
summary: Envie um prompt e um tamanho para text_to_image. Adicione imagens de referência para editá-las ou combiná-las.
type: guide
updated: 2026-12-30
related:
  - /guides/video: Transforme a imagem em um clipe
  - /guides/pricing: Quanto custa cada imagem
  - /errors/task-failures: O que fazer quando uma imagem falha
---

## Envie um prompt {#send-a-prompt}

`POST /v1/text_to_image` recebe um modelo, um prompt e um `ratio`, que é o tamanho em pixels. É uma das formas mais baratas de começar.

::sample quickstart-image

Cada modelo tem sua própria lista de tamanhos. Alguns também aceitam `auto`, que deixa o modelo escolher.

::playground

## Tenha mais detalhes {#get-more-detail}

Alguns modelos aceitam mais configurações, como quanto esforço dedicar a uma imagem.

::sample text-to-image

## Use imagens de referência {#use-reference-images}

Adicione fotos de uma pessoa, produto ou estilo em `referenceImages`. Dê a cada uma um `tag` e use-o no prompt com um `@`. Consulte [Crie uma imagem a partir de referências](/guides/using-the-api#make-an-image-from-references).

Nem todo modelo lê tags. GPT Image 2.6, Seedream 5.5, Krea Image 3 e MiniMax H3 Image seguem a ordem das fotos.

## Edite uma parte da imagem {#edit-one-part-of-an-image}

O [Nano Banana 3](/models/nano_banana_3) aceita uma máscara do mesmo tamanho da sua imagem. As áreas brancas mudam e as pretas ficam como estão.

::sample nano-banana-mask

## Separe uma imagem em camadas {#split-an-image-into-layers}

Um modelo de camadas separa uma imagem em uma base e arquivos PNG transparentes. Depois você pode mover ou substituir cada parte.

::sample seedream-layers

::sample seedream-pro-layers

::sample nano-banana-layers

`output` traz os arquivos. `layers` diz o que é cada um e onde ele fica. Os modelos Seedream cobram por imagem retornada.

## Crie um design que você pode editar {#make-a-design-you-can-edit}

O [Nano Banana 3](/models/nano_banana_3) pode retornar um SVG, com texto e formas de verdade.

::sample nano-banana-svg

O [Ideogram Vector](/models/ideogram_vector) transforma uma imagem que você já tem em SVG.

::sample image-to-vector

## Se falhar {#if-it-fails}

Leia `failureCode` na tarefa e procure-o em [Corrija uma tarefa que falhou](/errors/task-failures).
