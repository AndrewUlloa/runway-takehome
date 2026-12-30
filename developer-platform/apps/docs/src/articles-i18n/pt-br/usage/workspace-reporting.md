---
outdated: true
title: Relatórios do workspace
summary: Exporte uso, membros e logs de auditoria do app da Runway para cada workspace que você gerencia.
type: guide
updated: 2026-12-30
related:
  - /usage/request-tags: Gere relatórios de uso da API
  - /guides/enterprise: Obtenha acesso
  - /errors/errors: Lide com um 429
---

> [!INFO] Para planos Enterprise
> Outros projetos recebem um `401`.

## O que você pode exportar {#what-you-can-export}

| | |
| --- | --- |
| Uso | Uma linha por geração, com quem a criou e quanto custou |
| Membros | Uma linha por pessoa em cada workspace |
| Log de auditoria | Logins, mudanças de membros, downloads, compartilhamentos e cobrança |

Isto cobre o app da Runway. Para o que o seu projeto de API gastou, use as [tags de requisição](/usage/request-tags). Os dois têm créditos separados.

## Conecte seu workspace {#connect-your-workspace}

1. No portal do desenvolvedor, abra **Gerenciar**, depois **Conexões**, e crie um código.
2. Cole o código no app da Runway.

Se você se conecta como você mesmo, vê todos os workspaces em que é administrador. Se conecta como workspace, vê só aquele. Sem uma conexão, as requisições retornam `400`.

## Exporte um mês de uso {#export-a-month-of-usage}

`from` está incluído e `to` não.

::sample month-of-usage

::sample workspace-usage-response

- **Guarde `transactionId`** e atualize a linha se ele aparecer de novo. Ele nunca muda, mas `status` pode mudar.
- **Some `credits`** para ter o custo real. Um reembolso é uma linha própria com número negativo.
- **Agrupe por `userId`,** porque `email` fica vazio depois que uma conta é excluída.
- **Espere `null`** em `taskId` para o App Studio e em `projectId` para trabalhos mais antigos.

`projectId` é um projeto do app da Runway, não o seu projeto de API.

## Leia todas as páginas {#read-every-page}

Cada resposta tem até 100 linhas. Enquanto `hasMore` for `true`, envie `nextCursor` de volta como `cursor` com os mesmos filtros. Os exemplos fazem isso por você.

## Escolha workspaces {#choose-workspaces}

Envie até 50 IDs em `workspaceIds`. Um ID errado retorna `400`, então um erro de digitação não esconde linhas de um relatório. Se você conectou mais de uma organização, adicione também `organizationId`.

::sample usage-for-workspaces

## Some os créditos de cada workspace {#total-the-credits-for-each-workspace}

::sample roll-up-usage

::sample usage-totals-response

Agrupe por `projectId`, `userId` ou `tool` do mesmo jeito.

## Liste os membros {#list-members}

Você recebe todas as pessoas como estão agora, incluindo convites abertos e pessoas removidas.

::sample member-snapshot

::sample workspace-members-response

| status | deactivationReason | O que significa |
| --- | --- | --- |
| `active` | `null` | Um membro |
| `invited` | `null` | Ainda não aceitou |
| `deactivated` | `removed` | Foi removido |
| `deactivated` | `invite_ended` | O convite foi recusado ou retirado |
| `deactivated` | `suspended` | A conta da Runway está suspensa |

Alguém em três workspaces tem três linhas. `lastActiveDate` é o último dia em que a pessoa usou a Runway em qualquer lugar, não o último login.

## Leia o log de auditoria {#read-the-audit-log}

O evento mais recente vem primeiro. Filtre com até 50 `actions` ou até 50 `actorEmails`.

::sample audit-log-filter

::sample audit-log-response

## Leia um evento {#read-one-event}

::sample audit-log-event

::sample audit-event-response

`metadata` muda conforme a ação, então confira se um campo existe antes de usá-lo. Um `404` pode significar que o evento está fora dos seus workspaces.

## Execute toda noite {#run-it-every-night}

Peça um dia inteiro por vez. O fim de um dia é o começo do próximo, então nenhuma linha conta duas vezes.

::sample usage-for-one-day

Os membros não têm datas. Substitua sua cópia a cada vez e guarde as antigas se quiser ver mudanças.

## Limites e erros {#limits-and-errors}

Cada endpoint aceita 10 requisições em 10 segundos.

| Status | Causa |
| --- | --- |
| `400` | Um filtro errado, nenhuma conexão ou um workspace que você não gerencia |
| `401` | Uma chave errada, ou um plano que não é Enterprise |
| `404` | O evento de auditoria não existe, ou você não pode vê-lo |
| `429` | Requisições demais. Espere e tente de novo. |
