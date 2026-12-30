---
title: ワークフローを公開する
summary: RunwayアプリのワークスペースをRunway Devプロジェクトにリンクし、ワークフローをエンドポイントとして公開して、開発者ポータルでバージョンIDと入力ノードのIDを確認します。
type: guide
updated: 2026-12-30
related:
  - /workflows/running: 公開したワークフローを実行する
  - /usage/organizations-and-roles: ワークスペースを連携できる人
---

ワークフローは[Runwayアプリ](https://app.runwayml.com/workflows)で構築し、Runway Devのプロジェクトに公開します。公開するには、Runwayアプリのワークスペースとプロジェクトを一度リンクする必要があります。

## Runwayアプリのワークスペースをリンクする {#link-a-runway-app-workspace}

1つのワークスペースは、1つのRunway Devプロジェクトにリンクできます。リンクには両側の管理者が必要です。プロジェクトの管理者がコードを作成し、ワークスペースの管理者がそれを使います。

1. [開発者ポータル](/console/keys)で**Manage**、**Connections**の順に開きます。**Link Runway app account**で**Get started**（すでにリンクがある場合は**Link a new workspace**）を選び、ワンタイムコードをコピーします。コードは6時間で期限が切れます。
2. Runwayアプリで**Workspace Settings**を開き、**Developer account**の**Link**を選んでコードを貼り付けます。エンタープライズプランでは、代わりに**Organization Settings**からリンクします。[開発者アカウントとウェブアプリのアカウントのリンク](https://help.runwayml.com/hc/en-us/articles/50682640721555-Linking-Developer-and-Web-App-accounts)をご覧ください。

アカウントをリンクすると、ワークスペースのEditorとAdminは、プロジェクトにワークフローを公開できます。実行には、そのプロジェクトのAPIキーを使います。

## エンドポイントを公開する {#publish-an-endpoint}

Runwayアプリでワークフローを構築してテストします。[ワークフローの紹介](https://help.runwayml.com/hc/en-us/articles/45763528999699-Introduction-to-Workflows)をご覧ください。次に**Publish**、**Publish new endpoint**の順に選び、エンドポイントで公開する入力と出力を選びます。実行の`output`に含まれるのは、公開した出力だけです。別のワークスペースのアセットを使っているために公開に失敗する場合は、ワークフローを自分のワークスペースに複製し、その複製を公開してください。

入力を非公開にしても、開発者ポータルのフォームに表示されなくなるだけです。値は`GET /v1/workflows/{id}`で読み取ることができ、リクエストで設定することもできます。

## 開発者ポータルで確認する {#find-it-in-the-developer-portal}

開発者ポータルで**Workflows**を開きます。各ワークフローには、公開済みのバージョンが**Endpoint ID**ごとに表示されます。バージョンのページには、公開された各入力のラベルと**ノードID**、テスト入力でバージョンを実行するフォーム、cURL、Node.js、Pythonのサンプルを表示する**Get code**があります。リクエストでは、入力をノードIDで指定します。[ワークフローを実行する](/workflows/running)をご覧ください。

## バージョン {#versions}

統合を更新するには、ワークフローをもう一度公開し、新しいバージョンをテストしてから、統合が呼び出すIDを変更します。IDをコードではなく設定に置いておけば、リリース作業なしで切り替えられます。

以前のバージョンも引き続き利用できます。`GET /v1/workflows`は、公開済みのすべてのワークフローとそのバージョンを新しい順に一覧で返します。
