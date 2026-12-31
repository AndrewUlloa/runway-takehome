---
title: Exporte o uso, os membros e os logs de auditoria do workspace
summary: Obtenha o uso de créditos por geração, um retrato dos membros e o histórico de logs de auditoria dos workspaces do app web da Runway que a sua organização administra. Use a API para rateio de custos, conferência de licenças, pipelines de auditoria e revisões de segurança.
type: guide
updated: 2026-12-30
related:
  - /usage/request-tags: Gere relatórios de uso da API
  - /guides/enterprise: Obtenha acesso
  - /errors/errors: Lide com um 429
---

> [!NOTE] Somente planos Enterprise
> Estes endpoints só funcionam para organizações em um plano Enterprise. Solicitações de qualquer outro projeto retornam `401`.

Quatro endpoints informam sobre os workspaces do app web da Runway vinculados ao projeto de API: uma linha por geração com os créditos gastos, uma linha por membro com a função e o status, e as entradas do log de auditoria, em lista ou uma a uma com todos os detalhes.

Os motivos mais comuns para usá-los:

* Repassar o custo dos créditos ao cliente ou centro de custo que os gastou.
* Conferir quem ocupa uma licença e identificar quem já deveria ter sido desligado.
* Enviar eventos de auditoria às ferramentas de log e segurança que você já usa.
* Obter o histórico completo de atividade na Runway para uma revisão de segurança.

Para consultas pontuais, use o app web: [Enterprise Analytics](https://help.runwayml.com/hc/en-us/articles/27339017751699-Enterprise-Analytics) e [Enterprise Audit Logs](https://help.runwayml.com/hc/en-us/articles/53089650822803-Enterprise-Audit-Logs) filtram na tela e exportam em CSV. A API serve para manter algo sincronizado sem intervenção humana.

`/v1/organization/usage` é diferente: informa o que este projeto de API gastou nas próprias chamadas. Os créditos do app web e os da API são [separados](https://help.runwayml.com/hc/en-us/articles/50683115755155-Runway-API-FAQs). Para rotular o gasto da API e dividi-lo por equipe ou campanha, veja [Tags de requisição](/usage/request-tags).

> [!NOTE] Dica
> Para as definições exatas de parâmetros e campos, veja a [referência da API](/api).

## Antes de começar {#before-you-start}

O projeto de API precisa estar [vinculado a uma conta da Runway](https://help.runwayml.com/hc/en-us/articles/50682640721555-Linking-Developer-and-Web-App-accounts): gere um código de uso único no portal do desenvolvedor, em Manage → Connections, e cole-o no app web.

Quem cria o vínculo define o que o projeto de API pode ler:

* Um vínculo criado por uma pessoa cobre todos os workspaces da organização em que ela tem a função de [admin](https://help.runwayml.com/hc/en-us/articles/43200006470163-Role-permissions-table).
* Um vínculo criado ao atuar como um workspace cobre só aquele workspace.

Não é possível ampliar esse escopo pela API. Sem vínculo, as solicitações falham com `400` e `No workspace is linked to this API project.`

Toda solicitação precisa dos cabeçalhos padrão:

```sh Cabeçalhos
Authorization: Bearer $RUNWAYML_API_SECRET
X-Runway-Version: 2024-11-06
```

## Exporte um mês de uso de créditos {#export-a-month-of-credit-usage}

`/v1/organization/webapp/usage` retorna uma linha por geração, da mais recente para a mais antiga. Aqui, `from` e `to` são obrigatórios. `from` é inclusivo, e `to`, exclusivo.

::sample month-of-usage

**Node**

Nenhum SDK tem um método tipado para estes endpoints, então use o `get` genérico do cliente:

```ts Node
import RunwayML from '@runwayml/sdk';

const client = new RunwayML();

const page = await client.get('/v1/organization/webapp/usage', {
  query: { from: '2026-01-01T00:00:00Z', to: '2026-02-01T00:00:00Z' },
});
```

Cada linha informa quem gerou o quê, onde e a que custo:

::sample workspace-usage-response

Alguns campos exigem atenção:

* `transactionId` é único para a linha e estável entre solicitações; use-o para eliminar duplicatas quando as extrações se sobrepõem.
* `taskId` é a geração a que a linha pertence. Uma cobrança e os reembolsos dela têm o mesmo valor, que é `null` no uso do App Studio, em que não há geração.
* `type` é `charge` ou `refund`. Um reembolso é uma linha própria com `credits` negativo, então a soma de `credits` já desconta os reembolsos.
* `email` fica vazio quando a conta da pessoa é excluída permanentemente, então use `userId` como chave dos relatórios.
* `timestamp` é o momento em que a geração foi cobrada, que é a referência para conferir uma fatura.
* `unit` é sempre `credits`.

`status`, `outputType` e `outputCount` descrevem a geração no momento da consulta, não no da cobrança, então `status` pode mudar entre extrações. Se armazenar as linhas, faça upsert por `transactionId`. Uma linha de reembolso também traz o `status` da geração, então um reembolso não significa que ela falhou. `outputCount` é o número de arquivos que a geração retornou, inclusive os excluídos depois, e é `0` quando não retornou nenhum, por exemplo durante a execução ou após uma falha. Os três são `null` quando `taskId` é `null` ou a geração não existe mais, e `outputType` também é `null` quando o tipo nunca foi registrado. A [referência da API](/api) lista os valores possíveis de `status` e `outputType`.

`projectId` e `projectName` dizem em qual projeto do app web a geração foi feita. É um projeto dentro de um workspace, não o seu projeto de API. Ambos são `null` quando não há projeto registrado na linha, o que inclui trabalho feito fora de um projeto, uso do App Studio e gerações feitas antes da implantação do registro de projetos (do fim de maio a meados de agosto de 2026). `projectName` é o nome atual do projeto, então agrupe por `projectId`. Projetos arquivados e excluídos mantêm os dois valores.

São linhas brutas, não resumos. Não há endpoint de agregação; totais como créditos por workspace ou usuários ativos por mês ficam por sua conta, e é isso que o exemplo de rateio abaixo faz.

## Percorra todas as linhas {#page-through-every-row}

Os três endpoints de lista usam a mesma estrutura: `data`, `hasMore`, `nextCursor`. `limit` aceita de 1 a 100, com padrão 50. Para a próxima página, envie `nextCursor` como `cursor`, com os mesmos filtros. Trate os cursores como strings opacas e repasse-os sem alterações. Você terminou quando `hasMore` for `false` e `nextCursor` for `null`.

::sample roll-up-usage

Um mês movimentado chega a milhares de linhas, então fique atento ao limite de taxa abaixo.

## Consulte workspaces específicos {#report-on-specific-workspaces}

Dois filtros opcionais funcionam nos três endpoints de lista. `workspaceIds` aceita até 50 IDs separados por vírgula e, por padrão, cobre todos os workspaces que a conta vinculada administra. Um ID fora do escopo faz a solicitação inteira falhar com `400`: um erro de digitação não reduz um relatório sem você perceber. `organizationId` escolhe a [organização](https://help.runwayml.com/hc/en-us/articles/40261817303699-Organization-spaces-for-Enterprise): opcional com uma vinculada, obrigatório com várias. Acrescente qualquer um deles a uma das três solicitações de lista:

::sample usage-for-workspaces

## Agregue o uso para rateio {#roll-usage-up-for-chargeback}

Toda linha traz `workspaceId` e `credits`, então um relatório de rateio é só um agrupamento das linhas que você já tem:

Isso dá os números para faturar:

::sample usage-totals-response

Agrupe por `projectId` para um detalhamento por projeto, por `email` para um por pessoa ou por `tool` para ver onde o gasto acontece. Os créditos Enterprise vêm de [uma reserva compartilhada](https://help.runwayml.com/hc/en-us/articles/32117491177619-Enterprise-Credits); como dividi-los é decisão sua.

## Tire um retrato dos membros do workspace {#take-a-snapshot-of-workspace-members}

`/v1/organization/webapp/members` retorna uma linha por pessoa por workspace: membros atuais, convites pendentes e membros removidos. Ele descreve cada workspace no momento da chamada, então não há `from` nem `to`.

::sample member-snapshot

Cada linha diz quem é a pessoa, a qual workspace a linha se refere, a função dela e se ainda é membro:

::sample workspace-members-response

`status` e `deactivationReason`, juntos, descrevem a situação de cada participação:

| `status` | `deactivationReason` | O que significa |
| - | - | - |
| `active` | `null` | Membro do workspace. |
| `invited` | `null` | Convidado, com o convite ainda não aceito. |
| `deactivated` | `removed` | Era membro e foi removido do workspace. |
| `deactivated` | `invite_ended` | O convite foi recusado ou revogado. Os dois casos são registrados da mesma forma. |
| `deactivated` | `suspended` | A conta da pessoa na Runway está suspensa. |

Alguns campos exigem atenção:

* Quem está em vários workspaces tem uma linha em cada um. Para contar pessoas, agrupe por `userId` ou, no caso de um convite sem `userId`, por `email`.
* `membershipId` é único para a linha e estável entre solicitações; use-o para atualizar as linhas armazenadas.
* `userId` é `null` em convites para um e-mail que ainda não tem conta na Runway. Nos demais casos, use-o como chave dos relatórios: ele continua igual quando o e-mail muda.
* `role` é `viewer`, `editor`, `admin` ou `non-generating-admin` (Billing Admin).
* Pessoas cuja conta na Runway foi excluída não aparecem.

`deprovisionedAt` é, aproximadamente, quando a participação terminou: a última alteração dela. É `null` enquanto a participação não terminou, inclusive em contas suspensas. `lastActiveDate` é a última data em UTC em que a pessoa usou a Runway em qualquer workspace, então pode ser posterior a `deprovisionedAt`. É uma data, não um horário de login; para logins exatos, leia os eventos de auditoria `UserLogin` e `SSOLogin`. `lastActiveDate` é `null` para quem nunca aceitou o convite ou não tem atividade registrada.

As linhas são ordenadas por `membershipId`.

## Leia o log de auditoria {#read-the-audit-log}

`/v1/organization/webapp/audit_logs` retorna os mesmos eventos que um administrador vê em Organization Settings → Audit Logs, do mais recente para o mais antigo, com a mesma estrutura e os mesmos filtros. Aqui, `from` e `to` são opcionais. Omita os dois para percorrer todo o histórico de trás para frente.

Dois filtros são específicos dele. `actions` aceita até 50 ações de auditoria e rejeita valores não aceitos com `400`. `actorEmails` aceita até 50 e-mails, e um endereço que a Runway não reconhece retorna uma página vazia, não um erro.

As ações aceitas cobrem logins e provisionamento de SSO, mudanças de participação, atividade de arquivos e compartilhamento e eventos de cobrança, incluindo `AssetDownloaded` e `CreditsTransferred`. A [referência da API](/api) lista todos os valores aceitos.

::sample audit-log-filter

::sample audit-log-response

`actorUsername` e `actorEmail` podem ser `null`, então não dependa de nenhum deles para identificar o autor. `actorDeleted` significa que a pessoa foi excluída depois.

## Obtenha todos os detalhes de um evento {#get-the-full-detail-for-one-event}

Para ver tudo o que foi registrado sobre um evento, busque-o pelo `eventId`:

::sample audit-log-event

Você recebe os campos da lista, mais `metadata` específico da ação e os detalhes da solicitação de que uma investigação precisa:

::sample audit-event-response

`metadata` usa chaves legíveis, como `Invited member` e `Previous role`, e traz só as relevantes para a ação, então leia prevendo que alguma chave pode faltar.

Este endpoint também aceita `organizationId`. Um evento inexistente e um fora do seu escopo retornam `404`, então um `404` não prova que nada aconteceu.

## Execute de forma agendada {#run-it-on-a-schedule}

Para uma exportação noturna, peça um período fechado em vez de guardar um cursor entre execuções. Um cursor só vale com os filtros com que foi emitido:

::sample usage-for-one-day

Como `to` é exclusivo, períodos consecutivos se encaixam sem contar duas vezes a linha do limite.

Os logs de auditoria permitem outra abordagem: comece pela entrada mais recente e pare de paginar ao chegar a um `eventId` que já armazenou.

O endpoint de membros não tem período. Busque todas as páginas a cada execução e substitua o retrato anterior. Para acompanhar mudanças ao longo do tempo, guarde a cópia de cada execução e compare-as.

## Erros e limites de taxa {#errors-and-rate-limits}

Cada endpoint permite 10 solicitações a cada 10 segundos por projeto de API e depois responde `429 Too Many Requests`. Uma pausa curta entre as páginas mantém o ciclo dentro do limite.

| Status | O que significa |
| - | - |
| `400` | Falha de validação em `from`, `to`, `cursor`, `actions`, `workspaceIds`, `organizationId` ou `actorEmails`. Também: nenhuma conta vinculada, `organizationId` ausente quando há várias vinculadas ou um workspace fora do escopo. |
| `401` | Chave de API ausente ou inválida, organização sem plano Enterprise, conta vinculada sem workspace de organização ou `organizationId` não vinculado a este projeto. |
| `404` | A entrada do log de auditoria não existe ou não é visível para os workspaces vinculados. Somente no endpoint de detalhes. |
| `429` | Limite de taxa excedido. |

Siga as orientações sobre [tratamento de erros](/errors/errors) para que uma exportação agendada sobreviva a um `429` ocasional sem perder um dia de dados.
