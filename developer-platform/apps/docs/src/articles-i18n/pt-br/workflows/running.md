---
title: Como executar um Workflow
summary: Execute um Workflow publicado da Runway com uma única solicitação à API. Defina as entradas pelo ID do nó, aguarde a execução e leia as saídas, os erros por nó e o custo.
type: guide
updated: 2026-12-30
related:
  - /workflows/publishing: Obtenha o ID
  - /errors/task-failures: Consulte o código de falha de um nó
  - /assets/outputs: Salve os arquivos
---

Depois de [publicar um Workflow](/workflows/publishing), execute-o chamando `POST /v1/workflows/{id}` com o ID da versão (o **Endpoint ID** no portal do desenvolvedor). A solicitação inicia uma execução e retorna o ID dela. Depois, consulte `GET /v1/workflow_invocations/{id}` ou use a função de espera do SDK até a execução terminar. `GET /v1/tasks/{id}` não retorna execuções de Workflows.

## Encontre os IDs dos nós de entrada {#find-the-input-node-ids}

Uma solicitação define uma entrada pelo ID do nó e pela chave de saída dele: `prompt` para entradas de texto e `image`, `video` ou `audio` para entradas de mídia.

A página da versão no portal do desenvolvedor lista o ID do nó de cada entrada exposta. Você também pode lê-los em `GET /v1/workflows/{id}`, que retorna o grafo publicado. Uma entrada está exposta, a menos que tenha `exposedToApp: false`, e a chave é o nome em `nodeOutputs` do nó:

::sample workflow-input-node

## Execute um Workflow {#run-a-workflow}

Passe os valores em `nodeOutputs`. As entradas omitidas usam o valor salvo no grafo.

| Valor | Proporção | Uso |
| - | - | - |
| Primitivo | `{ "type": "primitive", "value": … }` | Entradas de texto |
| Mídia | `{ "type": "image" \| "video" \| "audio", "uri": … }` | Imagens, vídeo e áudio. `uri` aceita uma URL HTTPS, uma URI de upload da Runway ou uma [URI de dados](/assets/inputs) em base64 de até 5 MB. |

A API não rejeita um ID de nó ou chave que não corresponda a uma entrada; a execução usa o valor salvo. Copie os IDs da página da versão.

::sample run-workflow-guide

Por padrão, as funções de espera desistem após 10 minutos. Um grafo com várias etapas de vídeo pode demorar mais, então passe um `timeout` maior: em milissegundos no Node, em segundos no Python. Ao esgotar o tempo, elas lançam `WorkflowInvocationTimedOutError` no Node e `WorkflowInvocationTimeoutError` no Python; a execução continua, e você pode seguir consultando.

## Status da execução {#invocation-status}

| Status | Significado |
| - | - |
| `PENDING` | A execução está na fila. |
| `THROTTLED` | A execução está na fila e ainda não começou. Trate como `PENDING`. |
| `RUNNING` | O grafo está em execução. `progress` sobe de 0 a 1. |
| `SUCCEEDED` | Nenhum outro nó pode ser executado. Nós individuais ainda podem ter falhado ou sido ignorados; veja [Execuções parciais](#partial-runs). |
| `FAILED` | A execução parou por completo, em geral porque o grafo não pôde começar. Leia `failure` e, quando houver, `failureCode`. |

Não consulte mais de uma vez a cada cinco segundos. As funções de espera do SDK retornam quando a execução é concluída com sucesso e lançam `WorkflowInvocationFailedError` quando ela falha.

## Execuções parciais {#partial-runs}

Uma execução é bem-sucedida quando nenhum outro nó pode ser executado, então um nó pode falhar, por exemplo por um prompt moderado ou uma queda do provedor, e a execução como um todo ter sucesso. Os nós depois de um nó com falha não são executados, nem um nó sem uma entrada obrigatória. Não confie só em `status`: verifique `nodeErrors` e se `output` tem todos os nós esperados.

::sample workflow-partial-run

`nodeErrors` lista só os nós que falharam, não os ignorados depois deles. `failureCode` usa os mesmos códigos das [falhas de tarefas](/errors/task-failures) e pode estar ausente.

## Leia as saídas {#read-the-outputs}

`output` associa IDs de nós a listas de URLs das saídas que você expôs ao publicar. Durante a execução, inclui os nós expostos que já terminaram.

Essas URLs expiram em 24–48 horas. Busque a execução de novo para obter URLs novas e baixe os arquivos para o seu próprio armazenamento em vez de expor as URLs no produto. Veja [Saídas](/assets/outputs).

## Cost {#cost}

Uma execução usa os créditos do Runway Dev, não os do workspace do app da Runway. Cada nó executado é cobrado pelo próprio preço, sem cobrança à parte pelo Workflow. Quando todos os nós terminam, `cost.credits` informa o total em uma execução `SUCCEEDED` ou `FAILED`. Até lá, ele é omitido; se estiver ausente, busque a execução de novo. Veja as tarifas dos modelos em [Preços](/guides/pricing).

## Tags de requisição {#request-tags}

Você pode definir tags personalizadas no cabeçalho `X-Runway-Tags` da execução para atribuir os créditos a uma equipe, um ambiente ou um projeto. Toda geração iniciada pelo Workflow herda essas tags. Veja [Tags de requisição](/usage/request-tags).

## Cancele uma execução {#cancel-an-invocation}

Para interromper uma execução `RUNNING`, chame `DELETE /v1/tasks/{id}` com o ID dela ou `client.tasks.delete()` nos SDKs. Nenhum nó novo começa, mas os que já começaram ou estão na fila ainda são executados e cobrados.

## Erros {#errors}

* `POST /v1/workflows/{id}` retorna `404` se a versão não existir, tiver sido excluída ou tiver sido publicada em um projeto diferente do da sua chave de API.
* `POST /v1/workflows/{id}` retorna `400` se um nó do grafo publicado usar um modelo que não está mais disponível. Substitua o nó no app da Runway e publique uma nova versão.
* `POST /v1/workflows/{id}` retorna `400` se uma mídia de entrada não puder ser obtida ou passar dos [limites de entrada](/assets/inputs).
* `GET /v1/workflow_invocations/{id}` retorna `404` se a execução não existir ou tiver sido cancelada ou excluída. Não há um status `CANCELLED` para consultar.

Veja em [Erros HTTP](/errors/errors) os códigos que todo endpoint pode retornar.

## Referência {#reference}

- [Referência da API de Workflows](/api/run-workflow): veja os esquemas completos de solicitação e resposta no explorador interativo.
