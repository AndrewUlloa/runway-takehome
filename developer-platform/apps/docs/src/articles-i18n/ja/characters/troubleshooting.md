---
outdated: true
title: Charactersの問題を解決する
summary: 通話が始まらない、音や映像が出ないときの原因を調べます。
type: guide
updated: 2026-12-30
related:
  - /characters/tools/reference#when-a-tool-doesnt-work: ツールが動かないとき
  - /errors/errors: それぞれのHTTPステータスの意味
  - /errors/task-failures: それぞれの失敗コードの意味
---

## 症状から調べる {#start-with-what-you-see}

| | |
| --- | --- |
| 通話につながらない | 先にサーバーのルートを確認します。理由はそのレスポンスにあります。 |
| `401` | キーが間違っているか、オフになっています。[APIキー](/console/keys)で確認します。 |
| 1回目は動いたが、その後は動かない | 通話のたびに新しいセッションを作成します。セッションの情報は一度しか使えません。 |
| ブラウザがカメラや画面の許可を求めない | `https`または`localhost`を使います。それ以外では、ブラウザがこれらの機能を提供しません。 |
| キャラクターがカメラや画面を見られない | 声を確認します。[カスタムボイス](/characters/custom-voice)では動作しません。 |
| 通話が早く終わる | `maxDuration`に達しました。変更しなければ5分です。 |

## エラーを確認する {#see-the-error}

通話に`onError`を追加します。このファイルの最後のバージョンに例があります。

::sample choose-what-the-call-shows--components-calls-tsx

## 通話の状態を見る {#watch-the-calls-state}

テスト中はこれを通話の中に置き、公開する前に外します。

::sample choose-what-the-call-shows--components-debuginfo-tsx

## 最小限の通話を試す {#try-the-smallest-call}

同じキーで[サンプルアプリ](/characters/quickstart#run-the-sample-app)の1つを実行します。動く場合は、自分のコードと比べます。動かない場合は、キー、クレジット、ブラウザを確認します。

## 問い合わせる {#ask-for-help}

質問と一緒に次の情報を送ってください。キーは書かないでください。

- ブラウザとそのバージョン
- `@runwayml/avatars-react`または`@runwayml/avatars`のバージョン
- ブラウザのコンソールに出たエラー
- セッションのID
- 問題が起きる直前にしたこと

パッケージの問題は[GitHub](https://github.com/runwayml/avatars-sdk-react)で報告してください。アカウントについては[Runwayサポート](https://help.runwayml.com/hc/en-us/requests/new)にお問い合わせください。
