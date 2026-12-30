---
title: Uso e desempenho
summary: Veja quanto você gasta, com que frequência as tarefas falham e quão perto está dos limites.
type: guide
updated: 2026-12-30
related:
  - /usage/request-tags: Divida o uso por equipe ou cliente
  - /usage/tiers: O que cada limite significa
  - /errors/task-failures: Consulte um código de falha
---

## Confira seu saldo e seus limites {#check-your-balance-and-limits}

Isto retorna seus créditos, seus limites para cada modelo e o que você usou hoje.

::sample get-organization

## Veja quanto você gastou {#see-what-you-spent}

Isto retorna créditos por modelo e dia, em até 90 dias por vez. A atualização é de hora em hora, então a última hora pode faltar.

::sample query-usage

`startDate` está incluído e `beforeDate` não. Os dois são em UTC.

## Acompanhe quatro números {#watch-four-numbers}

| | |
| --- | --- |
| Tarefas com falha | Conte-as por `failureCode`. Um aumento de códigos `SAFETY` põe sua conta em risco. |
| Tarefas em espera | Um número constante indica que você precisa de um [nível mais alto](/usage/tiers). |
| Tempo até concluir | Meça do envio da requisição até `SUCCEEDED`, para cada modelo. Observe os 5% mais lentos, não só a média. |
| Custo de um resultado | Divida os créditos gastos pelos resultados que você aproveitou. Novas tentativas e resultados descartados contam. |

Guarde o ID da tarefa, o modelo, as tags e os horários de cada requisição. Assim você responde à maioria das perguntas sem chamar a API de novo.

## Deixe mais rápido {#make-it-faster}

- Envie muitas tarefas de uma vez. A Runway [as inicia em ordem](/guides/limits).
- Use links HTTPS em vez de URIs de dados, para que a própria requisição seja pequena.
- Use uma versão mais rápida do modelo para rascunhos e a completa para o resultado final.
