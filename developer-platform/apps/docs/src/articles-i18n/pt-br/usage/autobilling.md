---
outdated: true
title: Recarga automática
summary: Compre créditos automaticamente quando o saldo ficar baixo, para que seu app não pare.
type: guide
updated: 2026-12-30
related:
  - /usage/tiers: O máximo que você pode gastar em 30 dias
  - /usage/organizations-and-roles: Quem pode ativar
---

## Ative {#turn-it-on}

Você precisa da função Administrador ou Administrador de cobrança. Ela fica desativada até você mesmo ativá-la.

1. Abra [Cobrança](/console/billing) e configure a recarga automática.
2. Defina **Recarregar abaixo de**, o saldo que inicia uma compra.
3. Defina **Valor da recarga**, os créditos a comprar. O mínimo é 1.000 créditos, ou US$ 10.
4. Confira o **Limite mensal**, o máximo que ela pode gastar em 30 dias. Você pode defini-lo abaixo do que seu nível permite.
5. Adicione uma forma de pagamento e ative a recarga automática.

## Escolha os valores {#choose-the-numbers}

A Runway verifica seu saldo uma vez por hora. Defina o primeiro valor acima do que você gasta na hora mais movimentada, ou os créditos podem acabar entre as verificações.

Por exemplo, 50 vídeos de cinco segundos no Gen-4.5 usam 3.000 créditos. Se você pode criar tantos em uma hora, recarregue abaixo de pelo menos 3.000.

## O máximo que ela pode gastar {#the-most-it-can-spend}

Ela nunca passa do seu limite mensal nem do limite do seu [nível](/usage/tiers) em 30 dias. Se restar menos que o valor da recarga, ela compra o que resta. Se restar menos de US$ 10, a compra falha.

> [!NOTE] Proposta
> Um limite próprio é uma proposta nossa. Hoje, só existe o limite do seu nível.

## Desative {#turn-it-off}

Abra [Cobrança](/console/billing) e desative a recarga automática. Ela para na hora, e você mantém os créditos que comprou. Depois disso, suas chamadas falham quando o saldo chega a zero, então acompanhe-o ou adicione créditos por conta própria.

## Se um pagamento falhar {#if-a-payment-fails}

A Runway envia um e-mail e tenta de novo após 24 horas, e mais uma vez 24 horas depois. Após três falhas, ela para.

1. Descubra o motivo. Um cartão vencido precisa ser trocado, mas um cartão sem saldo talvez não.
2. Corrija em [Cobrança](/console/billing) e faça o pagamento manualmente.
3. Quando der certo, a recarga automática volta a funcionar.
