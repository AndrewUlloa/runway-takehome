---
outdated: true
title: Configure um router
summary: Dê um ID ao router, escolha os modelos, defina um objetivo e o máximo que uma geração pode custar.
type: guide
updated: 2026-12-30
related:
  - /model-routers/generating: Use o router
  - /guides/pricing: Quanto cada modelo custa
  - /usage/organizations-and-roles: Quem pode criar routers
---

## Crie o router {#create-it}

1. No portal do desenvolvedor, abra **Model Routers** e escolha **New config**.
2. Digite um ID de configuração, como `preview-fast`. Seu código o usa, e não dá para mudá-lo depois.
3. Digite um nome para as pessoas lerem. A descrição é opcional.
4. Salve. Todas as configurações abaixo têm um padrão, então você pode mudá-las depois.

## Escolha os modelos {#choose-the-models}

Um router novo pode usar todos os modelos, inclusive os que forem lançados depois.

| Comparar | Lista de permitidos | Lista de bloqueados |
| --- | --- | --- |
| O que pode rodar | Só os modelos da lista | Tudo, menos os modelos da lista |
| Modelos novos | Ficam de fora até você adicionar | Entram sozinhos |
| Bom para | Um conjunto fixo que você testou | Deixar de fora um ou dois modelos |

Uma lista pode ter modelos de vídeo, imagem e áudio. O router só olha para o tipo que você pediu.

## Escolha um objetivo {#pick-one-goal}

| | |
| --- | --- |
| Cost | O modelo mais barato que atende |
| Latency | O modelo mais rápido que atende |
| Quality | O melhor modelo que atende |

## Defina um limite de preço {#set-a-price-limit}

Defina o máximo de créditos que uma geração pode usar. Vídeo, imagem e áudio têm limites próprios, e um campo vazio significa sem limite.

Um modelo que passaria do limite é descartado antes da escolha. Se não sobrar nenhum, a requisição falha com [nenhum modelo compatível](/model-routers/generating#no-eligible-model), e nada é cobrado.

> [!NOTE] Um limite não é um objetivo
> O limite é uma barreira firme. O objetivo Cost só decide qual modelo vence entre os que ficam abaixo dele.

## Mude ou exclua {#change-or-delete-it}

- **Uma edição** vale para as requisições enviadas depois. As já enviadas mantêm as configurações antigas.
- **Excluir** é permanente, e todo app que envia o ID começa a falhar na hora. Se não tiver certeza de quem usa um router, pare de usá-lo primeiro e exclua depois.

Você também pode gerenciar routers pelo código, com `/v1/routers`.
