---
title: Tags de requisição
summary: Rotule solicitações de geração com X-Runway-Tags e filtre ou detalhe o uso de créditos do projeto por essas tags.
type: guide
updated: 2026-12-30
related:
  - /guides/usage-and-performance: O que mais acompanhar
  - /usage/workspace-reporting: Gere relatórios do app da Runway
---

Envie `X-Runway-Tags` em uma solicitação para rotular os créditos que ela gasta. Depois, você pode filtrar e detalhar [`POST /v1/organization/usage`](/api/query-usage) por esses rótulos ou fazer o mesmo na [página Usage](/console/usage) do portal do desenvolvedor.

Use tags para as dimensões que você já acompanha: uma equipe, um ambiente, uma campanha, o projeto de um cliente.

> [!WARNING] Cuidado
> As tags são armazenadas com a geração e aparecem nos relatórios de uso e no portal do desenvolvedor. Não inclua nelas dados pessoais de usuários finais, como nomes e e-mails.

> [!NOTE] Dica
> Para as definições exatas do cabeçalho e dos campos, veja a [referência da API](/api).

## Marque uma requisição {#tag-a-request}

O cabeçalho é uma lista de até 10 tags separadas por vírgulas. Cada tag é um rótulo simples (`campaign-q4`) ou um par `key:value` (`team:growth`). O par se divide no primeiro dois-pontos, então `region:us:west` tem a chave `region` e o valor `us:west`.

As tags não diferenciam maiúsculas de minúsculas e são armazenadas em minúsculas. Espaços ao redor da vírgula são ignorados, e uma tag repetida é armazenada uma só vez. Cada tag tem no máximo 64 caracteres: letras, números, `_`, `-`, `.`, `/` e `:`. Uma tag `key:value` precisa de chave e valor. O cabeçalho inteiro tem no máximo 1.024 caracteres. Uma tag fora dessas regras faz a solicitação ser rejeitada com `400`, antes de a geração começar.

O cabeçalho vale para solicitações que iniciam trabalho: chamadas diretas a modelos, chamadas a [Model Router](/model-routers), [receitas](/recipes), vídeos de personagens e sessões em tempo real, criação de vozes e execuções de [Workflow](/workflows).

::sample tag-a-request

Para colocar as mesmas tags em todas as chamadas de um cliente, defina o cabeçalho ao criá-lo: `defaultHeaders` no Node, `default_headers` no Python. Um valor de `X-Runway-Tags` na solicitação substitui esse padrão naquela chamada, então repita as tags que ainda quiser usar.

## Execuções de Workflows {#workflow-runs}

Uma tag em `POST /v1/workflows/{id}` é copiada para cada geração iniciada por aquela execução. Marque a execução uma vez. Veja [Como executar um Workflow](/workflows/running).

## Filtre e agrupe o uso {#filter-and-group-usage}

`POST /v1/organization/usage` retorna o uso de créditos deste projeto por modelo e por dia, em um período de até 90 dias. Esses totais são o que o projeto de API gastou. O uso do workspace do app web é uma exportação separada: [Relatórios do workspace](/usage/workspace-reporting). `startDate` e `beforeDate` são datas em UTC, e `beforeDate` é exclusiva. O uso é atualizado de hora em hora, então a atividade recente pode ainda não aparecer.

Dois campos leem as tags. `tags` conta só as gerações que têm todas as tags listadas (até 10, sem diferenciar maiúsculas). `groupBy` também não diferencia maiúsculas e acrescenta um detalhamento `resultsByTag` ao lado dos totais de `results` para essas mesmas gerações:

* `"tag"` cria um grupo por tag. Uma geração com várias tags conta em cada uma delas, então a soma dos grupos pode passar de `results`.
* `"tag:team"` (com qualquer chave) cria um grupo por valor daquela chave. Cada geração conta uma vez, na tag `team:<value>`. Se uma geração tiver dois valores para a mesma chave, conta uma vez, no primeiro em ordem alfabética. Uma geração sem tag para aquela chave aparece com `"tag": null`.

Quando você define `tags` ou `groupBy`, a resposta também inclui `tags`: as tags do uso no período, em ordem alfabética, limitadas às 1.000 com mais créditos. Essa lista cobre todo o período, inclusive tags fora do filtro `tags`, para você ver o que mais foi usado. `amount` é o total líquido de créditos daquela tag no dia e fica negativo quando os reembolsos superam as cobranças.

`tags` mantém as gerações que têm todas as tags listadas. Uma geração com `team:growth,env:prod,campaign-q4` corresponde a `["team:growth", "env:prod"]`. Esta consulta mantém o uso de produção e depois divide esses créditos pela chave `team`:

::sample usage-by-tag

**Node**

O SDK publicado tipa `retrieveUsage()` com `startDate` e `beforeDate`. Até a próxima versão do SDK incluir `tags` e `groupBy`, envie o corpo diretamente:

```ts Node
import RunwayML from '@runwayml/sdk';

const client = new RunwayML();

const usage = await client.post('/v1/organization/usage', {
  body: {
    startDate: '2026-11-01',
    beforeDate: '2026-12-01',
    tags: ['env:prod'],
    groupBy: 'tag:team',
  },
});
```

**Python**

`extra_body` é mesclado ao JSON enviado, então use os nomes dos campos como no corpo da solicitação (`groupBy`):

```python Python
from runwayml import RunwayML

client = RunwayML()

usage = client.organization.retrieve_usage(
    start_date="2026-11-01",
    before_date="2026-12-01",
    extra_body={
        "tags": ["env:prod"],
        "groupBy": "tag:team",
    },
)
```

::sample usage-by-tag-response

`team:growth` e `team:brand` são gerações de produção com aquela chave. O grupo `null` é o uso de produção sem tag `team`. Omita `groupBy` quando quiser só os totais filtrados de `results`. Omita `tags` quando quiser todas as gerações do período, inclusive as sem tag.

## No portal do desenvolvedor {#in-the-developer-portal}

A [página Usage](/console/usage) filtra por chave de API, modelo e tag e agrupa o gráfico por total, modelo, tag ou uma chave de tag. O gráfico e a exportação em CSV seguem essa seleção. Ela lê o mesmo uso de créditos de `POST /v1/organization/usage`.
