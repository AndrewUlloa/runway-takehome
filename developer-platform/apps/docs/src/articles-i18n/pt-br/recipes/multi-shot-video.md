---
title: Multi-Shot Video
summary: A receita Multi-Shot Video gera vídeos que alternam entre várias tomadas, usando o fluxo de várias tomadas da Runway para contar histórias mais ricas de produtos e marcas.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-ad: Product Ad
  - /recipes/product-swap: Product Swap
---

```facts
Custo: US$ 0,13 ou US$ 0,17 por segundo
Cria: Um vídeo
Você envia: Uma história ou uma lista de tomadas
Versão: `2026-06`
```

::playground

A receita **Multi-Shot Video** gera vídeos compostos de várias tomadas que alternam entre cenas, usando o fluxo de várias tomadas da Runway. Use-a quando uma única tomada contínua não for suficiente: narrativas de produto, filmes de marca e sequências que pedem variedade e ritmo.

## Como funciona {#how-it-works}

Escolha um modo. No modo **auto**, você fornece um único prompt narrativo, e a receita o divide em tomadas. No modo **custom**, você fornece a sua própria lista de 3–5 tomadas, e a receita as refina e monta. Nos dois casos, a receita retorna uma tarefa, que você aguarda para obter a saída pronta.

## Entradas {#inputs}

| Entrada | Obrigatório | Descrição |
| - | - | - |
| `mode` | Sim | `auto` divide um prompt narrativo em tomadas; `custom` refina a lista de tomadas que você fornecer. |
| `version` | Sim | Versão do fluxo. Use uma versão datada como `2026-06` para fixar o comportamento ou `unsafe-latest` para acompanhar a versão estável mais recente. |
| `prompt` | somente auto | Prompt narrativo a dividir em tomadas (máx. 2500 caracteres). |
| `shots` | somente custom | Uma lista ordenada de 3–5 tomadas, cada uma com um `prompt` (3–512 caracteres) e uma `duration` em segundos. A soma das durações deve ser igual a `duration`. |
| `firstFrame` | Não | Imagem opcional usada como primeiro quadro do vídeo de saída, como `{ uri }`. |
| `ratio` | Não | Dimensões da saída. As proporções de 720p (`1280:720`, `720:1280`, `960:960`) usam a faixa standard; as de 1080p (`1920:1080`, `1080:1920`, `1440:1440`), a faixa pro. O padrão é `1280:720`. |
| `duration` | Não | Duração total da saída em segundos: `5`, `10` ou `15`. O padrão é 10. |
| `audio` | Não | Define se o áudio deve ser gerado. O padrão é `true`. |

## Exemplo {#example}

O modo auto divide um único prompt narrativo em tomadas:

::sample multi-shot-video

O modo custom refina e monta a lista de tomadas que você fornecer. A soma das durações deve ser igual a `duration`:

::sample multi-shot-custom

Os exemplos com SDK aguardam a saída pronta. Com cURL, consulte `GET /v1/tasks/{id}` para obter o status e a URL do vídeo de saída: veja [Como usar a API](/guides/using-the-api).

## Dicas para melhores resultados {#tips-for-best-results}

* Escreva uma ideia clara por tomada e mantenha o prompt de cada uma focado em uma única cena.
* No modo custom, coloque as tomadas na ordem em que devem aparecer: a receita preserva a sequência.
* No modo custom, confira se a soma da `duration` de cada tomada corresponde à `duration` total.
* Repita a mesma descrição de produto ou estilo em todas as tomadas para manter a consistência visual.
* Saiba mais nas [diretrizes para mídia de referência](/recipes/reference-media).

## Referência {#reference}

- [Referência da API Multi-Shot Video](/api/multi-shot-video): veja o esquema completo de solicitação e resposta no explorador interativo.
