---
title: Workflows
summary: Crie um pipeline de geração em várias etapas como um grafo de nós no app da Runway, publique-o como endpoint privado e execute todas as etapas com uma única solicitação à API. Cada publicação cria um endpoint versionado, chamado pelo ID.
type: concept
updated: 2026-12-30
related:
  - /recipes: Pipelines prontos da Runway
  - /model-routers: Escolha um modelo para requisições avulsas
  - /usage/request-tags: Veja quanto custou cada execução
---

Um **Workflow** é um pipeline de geração que você cria como um grafo de nós no app da Runway e publica como endpoint privado no Runway Dev. Uma única solicitação executa todas as etapas (um modelo de linguagem que escreve prompts, modelos de imagem e vídeo, edições como juntar clipes ou adicionar áudio) e retorna as saídas que você escolheu expor.

## O que é {#what-it-is}

Um Workflow é um grafo de nós, e cada nó faz uma coisa:

* **Nós de entrada** guardam o texto, as imagens, o vídeo ou o áudio de que o pipeline parte.
* **Nós de modelo** executam, cada um, um modelo de imagem, vídeo ou áudio.
* **Nós de LLM** executam um modelo de linguagem que escreve ou reescreve texto, em geral prompts para nós seguintes.
* **Nós utilitários** cuidam das etapas intermediárias, como extrair um quadro, juntar clipes, adicionar áudio ou separar um JSON em valores individuais.

Você conecta a saída de um nó a uma entrada do mesmo tipo (texto, imagem, vídeo ou áudio) no nó seguinte. Ao publicar o Workflow como endpoint, escolhe quais entradas e saídas ele expõe.

## Como funciona {#how-it-works}

Cada publicação cria uma **versão** com ID próprio. Chamar `POST /v1/workflows/{id}` com esse ID inicia uma **execução** (invocation) do grafo, que você consulta até terminar.

Uma versão publicada mantém o grafo com que foi publicada. Editar o Workflow no app da Runway não a altera; publicar de novo cria outra versão com um novo ID, então a integração só muda quando você troca o ID que ela chama.

## Quando usar um {#when-to-use-one}

Use um **Workflow** quando o pipeline tiver várias etapas específicas do seu produto ou quando pessoas que não escrevem código precisarem ajustá-lo. Use uma [receita](/recipes) quando a Runway já oferecer o material de que você precisa como endpoint pronto, um [Model Router](/model-routers) quando fizer chamadas de geração avulsas e quiser que o modelo seja escolhido a cada solicitação, e um [modelo base](/guides/models) quando uma etapa em um modelo for suficiente.

Um Workflow executa as mesmas etapas em toda solicitação; um grafo não tem condições nem laços. Se a execução de uma etapa depender de um resultado anterior, chame as etapas, ou vários Workflows, no seu próprio código.

| | |
| --- | --- |
| Uma solicitação por pipeline | Envie as entradas uma vez e leia as saídas de uma única execução, em vez de encadear e aguardar cada geração no código. |
| Criado e testado visualmente | Execute os nós um a um no app da Runway até a saída ficar certa e depois publique. Não é preciso código para mudar o pipeline. |
| Endpoints versionados | Cada publicação recebe um ID próprio, então você decide quando a integração passa para uma nova versão. |
| Erros por nó | Se uma etapa falhar, a execução informa qual nó falhou e por quê, junto com as saídas que terminaram. |

## Primeiros passos {#get-started}

- [Publique um Workflow](/workflows/publishing): vincule um workspace do app da Runway ao projeto, publique um Workflow como endpoint e encontre o ID dele no portal do desenvolvedor.
- [Execute um Workflow](/workflows/running): defina as entradas pelo ID do nó, aguarde a execução e leia as saídas, os erros dos nós e o custo.
- [Referência da API](/api): veja os endpoints de Workflows no explorador interativo da API.
