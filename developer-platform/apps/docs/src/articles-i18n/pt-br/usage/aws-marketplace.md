---
title: AWS Marketplace
summary: Assine o Runway Dev pelo AWS Marketplace e cobre o uso na sua conta da AWS. Saiba como funciona a adesão e o que muda no seu projeto.
type: guide
updated: 2026-12-30
related:
  - /usage/tiers: Seu nível continua subindo com o uso
  - /guides/enterprise: Receba uma oferta privada
---

Você pode assinar o Runway Dev pelo [AWS Marketplace](https://aws.amazon.com/marketplace) e ter o uso cobrado na sua conta da AWS.

## Como funciona {#how-it-works}

Uma assinatura do AWS Marketplace vincula um projeto do Runway Dev que seja seu, novo ou existente, à sua conta da AWS.

Enquanto a assinatura estiver ativa, o uso da API pelo projeto é informado periodicamente à AWS e aparece na sua fatura. Os créditos da Runway já existentes no projeto são gastos primeiro; a cobrança pela AWS começa quando eles acabam. Uma assinatura pela oferta pública só fica ativa depois que a aprovamos. Veja [Aprovação](#approval).

O uso informado ao AWS Marketplace conta para os critérios de gasto da subida automática de [nível de uso](/usage/tiers). Compras de créditos qualificadas feitas antes de vincular a assinatura continuam contando para o nível do projeto.

Para pedir limites maiores, selecione **Request exception** na página Usage do projeto no portal do desenvolvedor. O processo é o mesmo para projetos cobrados pelo AWS Marketplace.

## Como assinar {#subscribing}

Assine a [oferta do Runway Dev](https://aws.amazon.com/marketplace/pp/prodview-iruhzes2gogto) no AWS Marketplace. A AWS redireciona você ao portal do desenvolvedor, onde você entra (ou cria uma conta) e escolhe ou cria o projeto ao qual vincular a assinatura.

Para orientações gerais da AWS, veja [Como assinar produtos SaaS](https://docs.aws.amazon.com/marketplace/latest/buyerguide/saas-subscriptions.html).

## Aprovação {#approval}

Se você assinar pela oferta pública do Runway Dev, precisamos aprovar a assinatura antes de a cobrança pela AWS começar. Ao vincular o projeto, o portal do desenvolvedor mostra um aviso de que a assinatura aguarda aprovação.

Até aprovarmos a assinatura, o projeto continua gastando os créditos da Runway normalmente. Se eles acabarem, não será possível criar novas gerações até você comprar mais créditos ou aprovarmos a assinatura. Você pode comprar créditos enquanto espera.

Se você assinar por uma oferta privada, a assinatura não precisa de aprovação.

## Como usar a API {#using-the-api}

Vincular uma assinatura não muda a forma de acessar ou usar a API. Você continua a [usar o Runway Dev](/guides/using-the-api) e o projeto como antes: as chaves de API existentes seguem funcionando, e o acesso a modelos e recursos permanece igual.

## Limitações {#limitations}

* Os créditos do Runway Dev já existentes no projeto são gastos primeiro. A cobrança pela AWS só começa quando eles acabam.
* Não é possível comprar mais créditos depois que a assinatura fica ativa.
* Não é possível configurar a [cobrança automática](/usage/autobilling) enquanto houver uma assinatura vinculada.

## Como cancelar a assinatura {#unsubscribing}

Cancele a assinatura no console do AWS Marketplace: veja [Como cancelar a assinatura SaaS](https://docs.aws.amazon.com/marketplace/latest/buyerguide/cancel-subscription.html#cancel-saas-subscription).

O cancelamento interrompe as cobranças futuras do AWS Marketplace depois de processado, e o projeto volta à cobrança padrão por créditos. O uso já cobrado na sua conta da AWS não é reembolsado.
