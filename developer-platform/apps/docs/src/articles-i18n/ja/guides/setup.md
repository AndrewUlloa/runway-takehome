---
outdated: true
title: アカウントを作成
summary: プロジェクト、キー、クレジットを用意します。準備ができたらAPIを呼び出せます。
type: guide
updated: 2026-12-30
related:
  - /guides/quickstart: 最初の動画を作る
  - /guides/api-keys: キーの保存、交換、無効化
  - /usage/organizations-and-roles: 誰が何をできるかを決める
---

## プロジェクトを作成する {#create-a-project}

メールアドレス、Google、またはAppleで[登録](/sign-up)し、最初のプロジェクトに名前を付けます。プロジェクトは1つの連携ごとの場所で、キーと使用状況が分かれています。クレジットとメンバーは[組織](/guides/projects-and-environments)のものです。

## キーを作成する {#create-a-key}

1. [APIキー](/console/keys)を開き、キーを作成します。
2. 「ステージング用サーバー」のように、誰が使うのかがわかる名前を付けます。後で正しいキーを無効にできます。
3. パスワードマネージャーにコピーします。キー全体が表示されるのは一度だけです。

キーの作成や無効化には、管理者または開発者のロールが必要です。

> [!WARNING] キーはプロジェクトに属します
> 作成した人を外しても、キーは使えるままです。その人のアクセスを終わらせるには、キーも無効にしてください。

## クレジットを追加 {#add-credits}

クレジットはAPIの呼び出しに使います。1クレジットは$0.01で、最低購入額は$10です。クレジットのないキーでは何も生成できないため、最初のリクエストの前に[クレジットを追加](/console/billing)してください。管理者または請求管理者のロールが必要です。

## 自分のコンピューターにキーを設定する {#set-the-key-on-your-computer}

SDKとコマンドラインツールは、`RUNWAYML_API_SECRET`からキーを読み取ります。

::sample set-the-key-as-a-variable--macos-and-linux

::sample set-the-key-as-a-variable--windows

`.env`ファイルに入れておくこともできます。リポジトリに入らないように、そのファイルを`.gitignore`に追加してください。

::sample set-the-key-as-a-variable--env

サーバーでは、シークレットマネージャーからキーを読み込みます。コードには決して書かないでください。
