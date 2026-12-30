---
title: Lidar com limites
summary: Uma tarefa THROTTLED começa sozinha. Um 429 significa que você precisa esperar antes de enviar mais.
type: guide
updated: 2026-12-30
related:
  - /usage/tiers: Os números de cada nível
  - /guides/task-lifecycle: O que cada status de tarefa significa
  - /errors/errors: Como tentar de novo
---

## Qual limite você atingiu? {#which-limit-did-you-reach}

| O que você vê | Limite | O que fazer |
| --- | --- | --- |
| Uma tarefa com o status `THROTTLED` | Tarefas simultâneas | Nada. Ela começa quando outra termina. |
| `429` ao criar uma tarefa | Gerações em 24 horas | Espere ou passe para um nível maior |
| Você não consegue comprar mais créditos | Gastos em 30 dias | Espere ou passe para um nível maior |

## Tarefas demais ao mesmo tempo {#too-many-tasks-at-once}

Você pode enviar todas as requisições juntas. A Runway guarda as excedentes e as inicia mais ou menos na ordem de chegada. Você não precisa de uma fila própria, e não há limite de requisições por minuto.

Por exemplo, você envia 200 vídeos e seu nível executa cinco por vez. Se cada um leva 15 segundos, todos os 200 terminam em dez minutos.

Mostre a tarefa limitada aos seus usuários como em espera. Se você a enviar de novo, pagará duas vezes.

## Gerações demais em um dia {#too-many-in-a-day}

O limite diário cobre as últimas 24 horas, não um dia do calendário. Cada geração deixa de contar 24 horas depois de criada, então o espaço vai abrindo aos poucos.

Os SDKs repetem um `429` algumas vezes por conta própria. Se ele continuar voltando, segure o trabalho e tente mais tarde.

## Consiga mais espaço {#get-more-room}

Seu [nível](/usage/tiers) sobe sozinho conforme você compra créditos. Se precisar de mais que o nível mais alto, ou de um número garantido de tarefas simultâneas, peça uma exceção na sua página de uso.
