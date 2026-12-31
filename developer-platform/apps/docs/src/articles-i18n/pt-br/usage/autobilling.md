---
title: Configuração da cobrança automática
summary: Configure a cobrança automática no Runway Dev: pagamentos automáticos, compras de créditos e limites de cobrança para gerar vídeos com IA sem interrupção.
type: guide
updated: 2026-12-30
related:
  - /usage/tiers: O máximo que você pode gastar em 30 dias
  - /usage/organizations-and-roles: Quem pode ativar
---

Para evitar que o projeto fique sem créditos, use a cobrança automática para recarregá-los automaticamente. [Crie uma conta](/sign-up) para começar.

## Como configurar a cobrança automática {#setting-up-autobilling}

Na aba de cobrança do projeto, escolha a opção de configurar a cobrança automática. Para configurá-la ou alterá-la, é preciso ter a função Admin ou Billing admin: veja [Projetos e funções](/usage/organizations-and-roles).

Primeiro, escolha os limites da cobrança automática:

1. O valor "recharge below" é o limite abaixo do qual os créditos devem ser recarregados.
2. O valor "recharge amount" é o número de créditos a comprar. Deve ser de pelo menos 1000 créditos (ou US$ 10).

Em seguida, informe uma forma de pagamento. Você pode adicioná-la pelo Stripe.

## Como funciona a cobrança automática {#autobilling-process}

A cada hora, verificamos se o saldo de créditos ficou abaixo do limite "recharge below". Se ficou, tentamos cobrar na forma de pagamento cadastrada o número de créditos definido em "recharge amount". Dependendo da sua localização, pode haver imposto sobre vendas.

Se o pagamento falhar, avisaremos por e-mail e tentaremos de novo após 24 horas. Se falhar outra vez, avisaremos por e-mail e faremos uma última tentativa 24 horas depois. Se as três tentativas falharem, a cobrança automática não será tentada novamente.

### Como corrigir a cobrança automática {#fixing-autobilling}

Dependendo do motivo da falha, pode ou não ser preciso informar uma nova forma de pagamento. Uma recusa por saldo insuficiente, por exemplo, pode não exigir outra, mas uma recusa por cartão vencido exige.

Depois de informar os novos dados de pagamento, você poderá acionar a cobrança automática manualmente no portal. Se esse pagamento for aprovado, a cobrança automática interrompida por três falhas seguidas será reativada.

## Considerações sobre níveis {#tier-considerations}

Cada nível de uso define um gasto mensal máximo: o número máximo de créditos que podem ser comprados em qualquer período de 30 dias. Se o gasto mensal restante do projeto no nível atual for menor que o "recharge amount", a recarga será limitada a esse valor restante.

Se o gasto mensal restante do projeto estiver abaixo de US$ 10, a cobrança automática falhará.
