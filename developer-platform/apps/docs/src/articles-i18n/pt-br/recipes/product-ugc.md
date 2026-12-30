---
outdated: true
title: Product UGC
summary: Crie um vídeo vertical de uma pessoa mostrando seu produto, no estilo de um post de rede social.
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: Prepare fotos de uma pessoa
  - /policies/usage-rules: Regras para usar o rosto de alguém
  - /recipes/product-ad: Um vídeo sem apresentador
---

```facts
Custo: A partir de US$ 1,92
Cria: Um vídeo vertical
Você envia: Duas fotos
Versão: `2026-06`
```

::playground

## O que você recebe {#what-you-get}

Um clipe com jeito de câmera na mão em que a pessoa da foto fala sobre o produto. UGC quer dizer conteúdo gerado por usuários.

> [!WARNING] Peça permissão antes
> Só use a foto de alguém que concordou em aparecer no seu anúncio.

## Escolha suas entradas {#choose-your-inputs}

```fields
characterImage | object | required | Uma foto da pessoa. A largura dividida pela altura precisa ficar entre 0,4 e 4.
productImage | object | required | Uma foto do produto, com os mesmos limites.
version | string | required | `2026-06` ou `unsafe-latest`.
productInfo | string | optional | O que o produto faz e o que mencionar, em até 2.500 caracteres.
userConcept | string | optional | O tom, ou o roteiro inteiro, em até 3.500 caracteres.
duration | integer | optional | De 4 a 15 segundos. São 15 se você não informar.
ratio | string | optional | `720:1280` ou `1080:1920`.
audio | boolean | optional | Adiciona som. Fica ligado se você não informar.
```

## Execute {#run-it}

::sample product-ugc

## Consiga um resultado melhor {#get-a-better-result}

- Use uma foto bem iluminada com o rosto inteiro à vista.
- Quando as palavras importam, escreva o roteiro completo em `userConcept`.

## Quanto custa {#what-it-costs}

| Tamanho | Primeiros 4 segundos | Cada segundo depois | 15 segundos |
| --- | --- | --- | --- |
| 720p | 192 créditos | 36 créditos | 588 créditos, ou US$ 5,88 |
| 1080p | 208 créditos | 40 créditos | 648 créditos, ou US$ 6,48 |
