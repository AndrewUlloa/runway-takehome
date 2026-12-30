---
outdated: true
title: Erros HTTP
summary: Tente de novo 429, 502, 503 e 504 depois de um intervalo. Para todo o resto, corrija a requisição.
type: reference
updated: 2026-12-30
related:
  - /errors/troubleshooting: Corrija um 400 ou 401 passo a passo
  - /errors/task-failures: Quando a tarefa começou e depois falhou
  - /guides/limits: O que fazer com um 429
---

## Todos os códigos {#every-code}

| Status | O que significa | Tentar de novo? |
| --- | --- | --- |
| `400` | Algo na requisição está errado. O campo `error` diz o quê. | Não |
| `401` | A chave está ausente, incorreta ou desativada. | Não |
| `402` | Sua organização não tem mais créditos. [Adicione créditos](/console/billing). Status proposto. | Não |
| `404` | Não há nada nesse endereço, ou foi excluído. | Não |
| `405` | O endereço não aceita este método, como `GET`. | Não |
| `429` | Você enviou requisições demais ou atingiu o limite diário. | Sim |
| `502` | A Runway está recusando requisições para proteger o serviço. | Sim |
| `503` | A Runway está recusando requisições para proteger o serviço. | Sim |
| `504` | A Runway está ocupada demais para responder a tempo. | Sim |

## Tente de novo do jeito certo {#retry-the-right-way}

1. Espere um segundo antes da primeira nova tentativa e depois dobre a espera a cada vez.
2. Some um atraso aleatório de até metade da espera. Sem ele, todos os seus servidores tentam de novo no mesmo instante.
3. Pare depois de algumas tentativas e conte à pessoa o que aconteceu.

Os [SDKs](/api-details/sdks) fazem isso por você.

## Quando os créditos acabam {#when-credits-run-out}

Propomos `402` para saldo vazio, porque a documentação da Runway ainda não indica um status para esse caso. Não tente de novo. [Adicione créditos](/console/billing) ou ative a [recarga automática](/usage/autobilling) para que isso não se repita.
