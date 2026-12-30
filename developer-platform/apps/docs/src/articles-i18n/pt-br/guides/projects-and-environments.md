---
title: Projetos e ambientes
summary: Use um projeto para cada app. Sua organização paga por todos, e você pode limitar quanto cada um gasta.
type: concept
updated: 2026-12-30
related:
  - /usage/organizations-and-roles: Decida quem pode fazer o quê
  - /guides/api-keys: Crie e troque chaves
  - /usage/request-tags: Divida o uso dentro de um projeto
---

## O que pertence a quê {#what-belongs-where}

| Organization | Project |
| --- | --- |
| Créditos e pagamentos | Chaves de API |
| [Nível](/usage/tiers) e limites | Uso e requisições anteriores |
| [Membros e funções](/usage/organizations-and-roles) | Um limite de gastos mensal, se você definir um |

Todos os projetos usam os mesmos créditos e dividem os mesmos limites. Ter mais projetos não aumenta nenhum dos dois.

> [!NOTE] Proposta
> A Runway ainda não tem organizações. Hoje, cada projeto tem seus próprios créditos, limites, membros e chaves.

## Escolha como separar seus ambientes {#choose-how-to-separate-your-environments}

| Comparação | Um projeto, uma chave para cada | Um projeto para cada |
| --- | --- | --- |
| Gastos | Um limite para os dois | Um limite para cada |
| Limites | Compartilhados, então um teste pode atrasar a produção | Também compartilhados |
| Uso | Filtre por chave ou [tag](/usage/request-tags) | Veja cada projeto |
| Ideal para | Equipes pequenas e trabalho inicial | Apps com usuários reais |

## Configure homologação e produção {#set-up-staging-and-production}

1. Crie um projeto para cada um, como "Acme staging" e "Acme production".
2. Defina um limite mensal baixo na homologação, para que um erro ali não gaste os créditos de que a produção precisa.
3. Crie uma chave em cada projeto, com o nome do servidor que a usa.
4. Guarde as duas com o mesmo nome, `RUNWAYML_API_SECRET`, nas configurações de cada servidor. Assim seu código continua igual.

Uma organização nova começa no [Nível 1](/usage/tiers), então compre créditos antes de lançar.
