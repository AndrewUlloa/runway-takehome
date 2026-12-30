---
title: 認証
summary: すべてのリクエストにAPIキーを付けます。キーはサーバーに置いてください。SDKが代わりに送ります。
type: guide
updated: 2026-12-30
related:
  - /guides/api-keys: キーを作成、交換、オフにする
  - /errors/troubleshooting#youre-receiving-a-401-unauthorized-response: 拒否されたキーを直す
  - /guides/mcp: 代わりにブラウザでログインする
---

## キーを保存する {#save-your-key}

[キーを作成](/console/keys)し、`RUNWAYML_API_SECRET`という名前で保存します。SDKとコマンドラインは、この名前を探します。

macOSまたはLinuxの場合：

::sample set-the-key-as-a-variable--macos-and-linux

Windowsの場合：

::sample set-the-key-as-a-variable--windows

## キーを使ってリクエストを送る {#send-a-request-with-it}

このリクエストは組織の情報を読み取ります。料金はかからないので、キーのテストに向いています。

::sample get-organization

SDKを使えば、コードにキーを書く必要はありません。自分でAPIを呼び出す場合は、すべてのリクエストに次の2つのヘッダーを付けます。

| | |
| --- | --- |
| `Authorization` | `Bearer`、スペース、キーの順に書きます |
| `X-Runway-Version` | `2024-11-06` |

## キーはサーバーに置いてください {#keep-it-on-your-server}

アプリがサーバーを呼び出し、サーバーがRunwayを呼び出します。

```states
# あなたのアプリ
依頼: ユーザーが動画を求める
# あなたのサーバー
確認: この人に許可があるか
送信: キーを付けてRunwayを呼び出す
# Runway
処理: 動画を作る
```

> [!WARNING] ブラウザにあるキーは公開されています
> 誰でもキーを読み取り、あなたのクレジットを使って、あなたの名義で生成できます。モバイルアプリや公開リポジトリも同じです。

## どのキーを使うか {#which-key-to-use}

キーは1つのプロジェクトに属し、そのプロジェクトのタスク、ファイル、キャラクターだけを扱えます。テストには別のプロジェクトを使いましょう。そうすれば、テストでのミスが公開中のアプリに影響しません。設定方法は[プロジェクトと環境](/guides/projects-and-environments)をご覧ください。

## キーが拒否された場合 {#if-the-key-is-refused}

`401`が返されます。キーがない、途中で切れている、オフになっている、のいずれかです。コードを実行する場所で変数が設定されているか確認し、[この手順](/errors/troubleshooting#youre-receiving-a-401-unauthorized-response)に進んでください。
