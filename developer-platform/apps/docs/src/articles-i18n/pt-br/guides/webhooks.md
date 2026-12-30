---
title: Webhooks
summary: A API da Runway ainda não envia webhooks. Em vez disso, consulte a tarefa ou envie o seu quando ela terminar.
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: O que cada status de tarefa significa
  - /api-details/sdks: Espere um resultado com um só método
---

## O que dá para fazer hoje {#what-you-can-do-today}

Não há configuração de endereço de webhook em uma tarefa nem em um projeto. Para saber que uma tarefa terminou, consulte-a.

- **Em um script,** use o método de espera do [SDK](/api-details/sdks). Ele verifica por você.
- **Em um app,** guarde o ID da tarefa, responda ao usuário e deixe um processo em segundo plano consultar a tarefa.

::sample wait-from-id

## Envie o seu {#send-your-own}

Um pequeno worker dá ao resto do seu sistema o mesmo resultado de um webhook:

1. Salve o ID da tarefa ao criá-la.
2. A cada cinco segundos ou mais, consulte as tarefas que ainda não terminaram.
3. Quando uma terminar, baixe o arquivo e chame seu próprio endereço com o ID e o status.
4. Marque como enviada, para que uma reinicialização não envie de novo.

Dê ao worker uma lista própria de tarefas abertas em vez de um timer para cada uma. Assim ele sobrevive a uma reinicialização.

## Se você usa Characters {#if-you-use-characters}

Uma [ferramenta de servidor](/characters/tools/server-tools) permite que um personagem chame seu servidor durante uma sessão ao vivo. É outro recurso, que não informa nada sobre tarefas.
