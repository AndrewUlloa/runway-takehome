---
outdated: true
title: Model Routers
summary: Defina suas regras uma vez e deixe a Runway escolher o modelo de cada requisição.
type: concept
updated: 2026-12-30
related:
  - /guides/models: Todos os modelos que um router pode escolher
  - /guides/choose-a-model: Escolha você mesmo
  - /recipes: Receba um anúncio pronto com uma chamada
---

## O que um router faz {#what-a-router-does}

Um router é um conjunto de regras salvas com um ID. Você envia o ID no lugar do nome de um modelo. A cada requisição, o router:

1. Descarta os modelos que você não permite, os que não conseguem fazer o que você pediu e os que passam do seu limite de preço.
2. Escolhe entre os restantes, pelo menor custo, menor espera ou melhor qualidade.
3. Executa a requisição e informa qual modelo usou e quanto custou.

Um só router serve para vídeo, imagem e áudio. Ele não acrescenta nenhum custo.

## Quando usar um {#when-to-use-one}

| Use um router quando | Use um modelo quando |
| --- | --- |
| Preço, velocidade ou qualidade importam mais do que qual modelo roda | Todo resultado precisa vir do mesmo modelo |
| Você quer modelos novos sem mudar o código | Você precisa de uma configuração que só um modelo tem |
| Nenhuma requisição pode custar mais que um valor definido | Você testou um modelo e ele atende bem |

Muitos apps têm dois: um que prioriza velocidade nas prévias e outro que prioriza qualidade no arquivo final.

## Primeiros passos {#get-started}

```cards
[Configure um router](/model-routers/configuration): Escolha os modelos, o objetivo e um limite de preço.
[Gere com um router](/model-routers/generating): Envie uma requisição e veja qual modelo ele escolheu.
```
