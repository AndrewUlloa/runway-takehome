---
title: Códigos de erro HTTP
summary: Entenda os códigos de erro e as respostas HTTP do Runway Dev. Resolva erros comuns e códigos de status e aprenda a tratar exceções da API corretamente.
type: reference
updated: 2026-12-30
related:
  - /errors/troubleshooting: Corrija um 400 ou 401 passo a passo
  - /errors/task-failures: Quando a tarefa começou e depois falhou
  - /guides/limits: O que fazer com um 429
---

A nossa API pode retornar vários erros. Esta tabela mostra o que esperar, por quê, e se é seguro repetir a solicitação.

| Status HTTP | Descrição | Pode repetir? |
| - | - | - |
| 400 | Há um problema em uma das entradas da solicitação. Espere uma resposta JSON com um membro `error` que explica o problema em linguagem legível. | Não |
| 401 | A chave de API informada não é válida. | Não |
| 404 | As solicitações retornam 404 quando o recurso referenciado não está disponível | Não |
| 405 | Este código é retornado quando um endpoint é chamado com um método HTTP que ele não aceita. | Não |
| 429 | Este código é retornado quando o cliente faz solicitações demais à API em um período. Também pode ser retornado quando os limites de uma integração são atingidos. | Sim |
| 502 | Este erro é retornado quando a Runway está descartando carga | Sim |
| 503 | Este erro é retornado quando a Runway está descartando carga | Sim |
| 504 | Este erro é retornado quando a Runway está sobrecarregada e não consegue atender à solicitação | Sim |

Ao repetir solicitações por causa de um erro, implemente [backoff exponencial](https://en.wikipedia.org/wiki/Exponential_backoff) e jitter. Para o jitter, adicione um atraso aleatório de até 50% ao intervalo entre as tentativas: isso evita o [efeito manada](https://en.wikipedia.org/wiki/Thundering_herd_problem).

Observação: os [SDKs da Runway](/api-details/sdks) tratam as novas tentativas automaticamente.
