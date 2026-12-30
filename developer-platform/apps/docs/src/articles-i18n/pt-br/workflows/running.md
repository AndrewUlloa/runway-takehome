---
outdated: true
title: Rode um workflow
summary: Envie o ID de uma versão com suas entradas, espere a execução e confira todas as saídas.
type: guide
updated: 2026-12-30
related:
  - /workflows/publishing: Obtenha o ID
  - /errors/task-failures: Consulte o código de falha de um nó
  - /assets/outputs: Salve os arquivos
---

## Encontre os IDs das entradas {#find-your-input-ids}

Sua requisição identifica cada entrada pelo ID do nó. Copie-os da página da versão no portal do desenvolvedor ou leia-os com `GET /v1/workflows/{id}`. Uma entrada é assim:

::sample workflow-input-node

Aqui, o ID do nó é o `id`, e a chave a enviar é `prompt`. Outros nós usam `image`, `video` ou `audio`.

## Inicie uma execução {#start-a-run}

::sample run-workflow-guide

| Tipo | O que enviar |
| --- | --- |
| Texto | `type` é `primitive`, e o texto vai em `value` |
| Imagem, vídeo ou áudio | `type` é `image`, `video` ou `audio`, e o link vai em `uri` |

Uma entrada que você deixa de fora usa o valor salvo no workflow.

> [!WARNING] Um ID errado não gera erro
> Se um ID ou uma chave não corresponder a uma entrada, a execução usa o valor salvo e segue em frente. Confira os IDs se um resultado ignorar o que você enviou.

## Espere terminar {#wait-for-it}

Consulte `/v1/workflow_invocations/{id}` a cada cinco segundos, com o ID que você recebeu. `/v1/tasks/{id}` não encontra execuções.

| Status | O que significa |
| --- | --- |
| `PENDING` | Esperando para começar |
| `THROTTLED` | Esperando uma vaga. Não há nada a fazer. |
| `RUNNING` | Em andamento. `progress` vai de 0 a 1. |
| `SUCCEEDED` | Todos os nós que podiam rodar terminaram. Alguns podem ter falhado. |
| `FAILED` | A execução inteira parou. Leia `failure` e `failureCode`. |

Os SDKs param de esperar depois de dez minutos, mas a execução continua. O exemplo espera mais, porque várias etapas de vídeo podem levar mais tempo que isso.

## Confira todas as saídas {#check-every-output}

Uma execução pode dar certo mesmo quando um dos nós falhou. Os nós que dependem dele são pulados.

::sample workflow-partial-run

- `nodeErrors` lista os nós que falharam, mas não os que foram pulados.
- `output` tem os arquivos, listados por nó. Confira se todos os nós que você espera estão lá.

Os links funcionam de 24 a 48 horas, então [salve os arquivos](/assets/outputs). Consulte a execução de novo para receber links novos.

## Quanto custa uma execução {#what-a-run-costs}

Você paga por cada nó que roda, pelo preço normal, com seus créditos de desenvolvedor. O workflow em si é gratuito. Quando todos os nós terminam, `cost.credits` traz o total. Adicione [tags de requisição](/usage/request-tags) para ver o custo por cliente ou equipe.

## Pare uma execução {#stop-a-run}

Envie `DELETE /v1/tasks/{id}` com o ID da execução. Nenhum nó novo começa, mas você ainda paga pelos que já começaram. Depois disso, consultar a execução retorna `404`.

## Se uma requisição falhar {#if-a-request-fails}

| Você recebe | Por quê |
| --- | --- |
| `404` ao iniciar uma execução | A versão foi excluída ou é de outro projeto |
| `400` ao iniciar uma execução | Um arquivo não pôde ser lido ou é [grande demais](/assets/inputs), ou um nó usa um modelo que não existe mais. Mude o nó no app e publique de novo. |
| `404` ao consultar uma execução | Ela foi parada ou excluída, ou nunca existiu |
