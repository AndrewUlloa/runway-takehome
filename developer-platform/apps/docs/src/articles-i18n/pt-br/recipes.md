---
outdated: true
title: Recipes
summary: Uma chamada para um anúncio pronto, uma imagem de produto ou um vídeo com várias tomadas. A Runway já fez as etapas do meio.
type: concept
updated: 2026-12-30
related:
  - /recipes/reference-media: Prepare fotos e vídeos que funcionam bem
  - /guides/pricing#recipes: Quanto custa cada receita
  - /workflows: Crie suas próprias etapas
---

## Escolha uma receita {#choose-a-recipe}

```cards
[Product Ad](/recipes/product-ad): Fotos de um produto viram um anúncio curto em vídeo.
[Product Swap](/recipes/product-swap): Coloque um produto novo em um vídeo que você já tem.
[Product UGC](/recipes/product-ugc): Uma pessoa apresenta seu produto, como em um post de rede social.
[Product Campaign Image](/recipes/product-campaign-image): Uma foto de produto vira quatro imagens de campanha.
[Multi-Shot Video](/recipes/multi-shot-video): Uma história, dividida em várias tomadas.
[Marketing Stock Image](/recipes/marketing-stock-image): Um briefing vira imagens para uma campanha.
[Ad Localization](/recipes/ad-localization): O mesmo anúncio, com o texto em outro idioma.
```

## Como uma receita funciona {#how-a-recipe-works}

Você envia fotos ou um prompt. A Runway escolhe os modelos, escreve os prompts e junta os resultados. Você recebe [uma tarefa](/guides/task-lifecycle), como em qualquer outra geração, e busca a saída do mesmo jeito.

## Uma receita é a escolha certa? {#is-a-recipe-the-right-choice}

| O que você quer | Use |
| --- | --- |
| Um resultado que um destas receitas cria | Uma receita |
| Controle do modelo e de cada configuração | Um [modelo](/guides/models) |
| Suas próprias etapas, em uma chamada | Um [workflow](/workflows) |
| Uma geração, com o modelo escolhido para você | Um [Model Router](/model-routers) |

## Escolha uma versão {#pick-a-version}

Toda requisição informa uma `version`. Uma data, como `2026-06`, mantém a receita igual até você mudá-la. `unsafe-latest` passa sozinha para cada versão nova, então os resultados podem mudar sem aviso. Em produção, use uma data.
