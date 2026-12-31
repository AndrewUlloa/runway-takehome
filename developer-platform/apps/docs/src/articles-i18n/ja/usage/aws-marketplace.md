---
title: AWS Marketplace
summary: AWS MarketplaceからRunway Devをサブスクリプション登録し、利用料をAWSアカウントに請求できます。利用開始の流れと、プロジェクトで変わる点を説明します。
type: guide
updated: 2026-12-30
related:
  - /usage/tiers: 使用量に応じてティアは上がり続ける
  - /guides/enterprise: プライベートオファーを受ける
---

[AWS Marketplace](https://aws.amazon.com/marketplace)からRunway Devをサブスクリプション登録し、利用料をAWSアカウントに請求できます。

## 仕組み {#how-it-works}

AWS Marketplaceのサブスクリプションは、新規または既存の、自分が所有するRunway DevプロジェクトをAWSアカウントにリンクします。

サブスクリプションが有効な間、プロジェクトのAPI使用量は定期的にAWSに報告され、AWSの請求書に記載されます。プロジェクトに残っているRunwayのクレジットが先に使われ、なくなるとAWSの請求が適用されます。公開リスティングからのサブスクリプションは、承認後に有効になります。[承認](#approval)をご覧ください。

報告されたAWS Marketplaceの使用量は、[利用ティア](/usage/tiers)の自動アップグレードに必要な支出額に加算されます。サブスクリプションをリンクする前の、対象となるクレジット購入も、引き続きプロジェクトのティアに加算されます。

上限の引き上げを申請するには、開発者ポータルのプロジェクトのUsageページで**Request exception**を選びます。AWS Marketplaceで請求されるプロジェクトでも、手順は同じです。

## サブスクリプションの登録 {#subscribing}

AWS Marketplaceの[Runway Devのリスティング](https://aws.amazon.com/marketplace/pp/prodview-iruhzes2gogto)からサブスクリプション登録します。AWSから開発者ポータルにリダイレクトされるので、ログイン（またはアカウントを作成）し、サブスクリプションをリンクするプロジェクトを選択または作成します。

AWSに関する一般的な説明は、[SaaS製品のサブスクリプション](https://docs.aws.amazon.com/marketplace/latest/buyerguide/saas-subscriptions.html)をご覧ください。

## 承認 {#approval}

Runway Devの公開リスティングからサブスクリプション登録した場合、AWSの請求が始まる前に当社の承認が必要です。プロジェクトをリンクすると、開発者ポータルに、サブスクリプションが承認待ちであることを知らせる通知が表示されます。

サブスクリプションが承認されるまで、プロジェクトは通常どおりRunwayのクレジットを使います。クレジットがなくなると、クレジットを購入するかサブスクリプションが承認されるまで、新しい生成はできません。承認を待つ間もクレジットを購入できます。

プライベートオファーからサブスクリプション登録した場合、承認は必要ありません。

## APIを使う {#using-the-api}

サブスクリプションをリンクしても、APIへのアクセス方法や使い方は変わりません。これまでどおり[Runway Devを使い](/guides/using-the-api)、プロジェクトを利用できます。既存のAPIキーは引き続き機能し、利用できるモデルや機能も変わりません。

## 制限事項 {#limitations}

* プロジェクトに残っているRunway Devのクレジットが先に使われます。AWSの請求が適用されるのは、そのクレジットがなくなってからです。
* サブスクリプションが有効になると、追加のクレジットは購入できません。
* サブスクリプションがリンクされている間は、[自動請求](/usage/autobilling)を設定できません。

## サブスクリプションの解除 {#unsubscribing}

AWS Marketplaceのコンソールからサブスクリプションを解約します。[SaaSサブスクリプションの解約](https://docs.aws.amazon.com/marketplace/latest/buyerguide/cancel-subscription.html#cancel-saas-subscription)をご覧ください。

解約の処理が完了すると、以降のAWS Marketplaceの請求は止まり、プロジェクトは標準のクレジット制の請求に戻ります。すでにAWSアカウントに請求された使用量は返金されません。
