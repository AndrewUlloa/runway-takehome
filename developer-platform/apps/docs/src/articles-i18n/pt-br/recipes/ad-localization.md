---
outdated: true
title: Ad Localization
summary: Passe o texto de um anúncio em imagem para outro idioma e mantenha o design.
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: Prepare seu anúncio
  - /recipes/marketing-stock-image: Crie uma imagem nova
  - /guides/image: Edite uma imagem com um prompt
---

```facts
Custo: US$ 0,21
Cria: Uma imagem
Você envia: Um anúncio em imagem
Versão: `2026-06`
```

::playground

## O que você recebe {#what-you-get}

O mesmo anúncio, com as palavras no novo idioma. A imagem e o layout continuam como estavam.

> [!WARNING] Confira as palavras
> Peça a alguém que leia o idioma para conferir o texto antes de publicar, sobretudo preços e avisos legais.

## Escolha suas entradas {#choose-your-inputs}

```fields
referenceImage | object | required | O anúncio a traduzir.
targetLanguage | string | required | Um código de idioma, como `ja`, `es`, `fr`, `de`, `ko`, `pt`, `ar`, `zh` ou `zh-Hant`. Escreva `ja`, não "Japanese".
version | string | required | `2026-06` ou `unsafe-latest`.
```

## Execute {#run-it}

::sample ad-localization

Para vários idiomas, envie uma requisição para cada um. Elas podem [rodar ao mesmo tempo](/guides/limits).

## Consiga um resultado melhor {#get-a-better-result}

- Use a maior versão do anúncio que você tiver, com texto fácil de ler.
- Letras simples com bom contraste funcionam melhor do que letras decoradas.

## Quanto custa {#what-it-costs}

Cada idioma é uma imagem, a 21 créditos ou US$ 0,21.
