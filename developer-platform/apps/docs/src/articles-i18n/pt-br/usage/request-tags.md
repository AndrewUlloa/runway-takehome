---
outdated: true
title: Tags de requisição
summary: Marque requisições com um cabeçalho e depois divida seus créditos por equipe, ambiente ou campanha.
type: guide
updated: 2026-12-30
related:
  - /guides/usage-and-performance: O que mais acompanhar
  - /usage/workspace-reporting: Gere relatórios do app da Runway
---

## Marque uma requisição {#tag-a-request}

Adicione `X-Runway-Tags` com até 10 tags, separadas por vírgulas. Uma tag é uma palavra, como `campaign-q4`, ou uma chave e um valor, como `team:growth`.

::sample tag-a-request

Para marcar tudo o que seu app envia, defina o cabeçalho uma vez ao criar o cliente. Use `default_headers` no Python ou `defaultHeaders` no Node. O cabeçalho de uma requisição o substitui, então repita as tags que quiser manter.

> [!WARNING] Deixe dados pessoais de fora
> As tags aparecem nos relatórios. Não coloque nelas nomes, e-mails nem nada que identifique uma pessoa.

## Regras para tags {#rules-for-tags}

| | |
| --- | --- |
| Caracteres | Letras, números e `_` `-` `.` `/` `:` |
| Tamanho | 64 por tag, 1.024 para o cabeçalho |
| Maiúsculas | Ignoradas. A Runway guarda as tags em minúsculas. |
| Chave e valor | Separados no primeiro dois-pontos, então `region:us:west` tem o valor `us:west` |

Uma tag que quebra uma regra retorna `400`, e nada é gerado.

As tags funcionam em chamadas de modelos, Model Routers, Recipes, sessões e vídeos de Characters, vozes e Workflows. Marque um Workflow uma vez, e cada geração da execução recebe a tag.

## Divida seu uso {#split-your-usage}

Peça o uso com `tags` para filtrar e `groupBy` para dividir. Isto mantém a produção e depois a divide por equipe.

::sample usage-by-tag

::sample usage-by-tag-response

Os créditos com tag `null` não tinham a tag `team`. Um valor pode ser negativo quando a Runway devolveu mais do que você gastou naquele dia.

- **`tags`** mantém as requisições que têm todas as tags listadas.
- **`groupBy: "tag"`** dá um total para cada tag. Uma requisição com três tags conta três vezes, então não some os totais.
- **`groupBy: "tag:team"`** conta cada requisição uma vez, pela tag `team` dela.

A resposta cobre até 90 dias e é atualizada a cada hora.

## Sem código {#without-code}

A página de uso do portal do desenvolvedor filtra por chave, modelo e tag e exporta o que você vê em CSV.
