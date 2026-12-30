---
outdated: true
title: Workflows
summary: Monte várias etapas no app da Runway, publique-as e rode todas com uma requisição.
type: concept
updated: 2026-12-30
related:
  - /recipes: Pipelines prontos da Runway
  - /model-routers: Escolha um modelo para requisições avulsas
  - /usage/request-tags: Veja quanto custou cada execução
---

## O que é um workflow {#what-a-workflow-is}

Um workflow é um grafo de etapas, chamadas de nós. Você o monta no app da Runway e conecta o resultado de um nó ao próximo.

| | |
| --- | --- |
| Entrada | O texto, a imagem, o vídeo ou o som de partida |
| Modelo | Cria uma imagem, um vídeo ou um som |
| LLM | Escreve texto, muitas vezes um prompt para um nó seguinte |
| Utilitário | Faz tarefas pequenas, como juntar clipes ou tirar um quadro de um vídeo |

## Do app ao seu código {#from-the-app-to-your-code}

```states
# No app da Runway
Montar: Conecte os nós e teste-os
Publicar: Escolha as entradas e saídas que as pessoas veem

# No seu código
Rodar: Envie o ID da versão e suas entradas
Buscar: Leia as saídas quando a execução terminar
```

Cada vez que você publica, recebe uma nova versão com um ID próprio. Edições posteriores no app não a mudam, então seu código continua funcionando até você trocar para o novo ID.

## Quando usar um {#when-to-use-one}

- Suas etapas são específicas do seu produto, e nenhuma [receita](/recipes) as cobre.
- Pessoas que não escrevem código querem mudar as etapas.
- Você quer uma requisição no lugar de muitas.

Um workflow roda sempre as mesmas etapas. Ele não pode pular nem repetir uma conforme o resultado. Se precisar disso, faça as chamadas pelo seu próprio código.

## Primeiros passos {#get-started}

```cards
[Publique um workflow](/workflows/publishing): Vincule seu workspace e receba um ID.
[Rode um workflow](/workflows/running): Envie entradas e depois leia as saídas.
```
