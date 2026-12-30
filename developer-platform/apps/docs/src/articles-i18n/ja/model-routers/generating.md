---
outdated: true
title: ルーターで生成する
summary: ルーターのIDと作りたいものを送ります。実行されたモデルと料金が返されます。
type: guide
updated: 2026-12-30
related:
  - /model-routers/configuration: ルーターが選べるモデルを変える
  - /guides/task-lifecycle: 結果を待つ
  - /errors/troubleshooting: 失敗したリクエストを直す
---

## 始める前に {#before-you-start}

[ルーター](/model-routers/configuration)が必要です。サンプルでは設定ID`preview-fast`を使っているので、自分のIDに置き換えてください。

縦横比は`aspectRatio`で、`16:9`のように送ります。個別のモデルが`ratio`で使う`1280:720`のようなサイズは、ここでは使えません。

## 動画を作る {#make-a-video}

画像から動画を始めるには、`role`を`first`にします。

::sample router-video

## 画像を作る {#make-an-image}

`outputCount`で最大10枚まで指定でき、参照画像を最大16枚追加できます。

::sample router-image

## 音声を作る {#make-audio}

::sample router-audio

`type`は、`promptText`の意味を決めます。

| | |
| --- | --- |
| `speech` | 読み上げる原稿。`voice`で読む声を選びます。 |
| `audio` | 作る音。0.5〜30秒です。`referenceAudios`を追加したり、`loop`で繰り返したりできます。 |
| `music` | 歌またはインストゥルメンタル。3〜600秒です |

## 選ばれたモデルを確認する {#see-what-it-picked}

レスポンスには、モデル、ルーター、目標、クレジットでの料金が含まれます。支払うのは、そのモデルの[通常料金](/guides/pricing)です。

## 無料でテストする {#test-it-for-free}

`dryRun`を付けると、何も生成されず、料金もかかりません。選ばれるモデルと料金の見積もりが返されます。実際のリクエストが失敗する場合は、このテストも同じように失敗します。

::sample router-dry-run

SDKにはまだこの設定がないため、SDKのサンプルではフィールドを直接追加しています。テストの実行も[上限](/guides/limits)に数えられます。

## エージェントに選ばせる {#let-an-agent-choose}

スクリプトやエージェントが、自分でルーターを調整できます。

1. `/v1/routers`でルーターを作成または変更します。
2. 実際に送る予定の入力で、テスト実行をします。
3. `routing`の中の`model`、`estimatedCost`、`resolvedSettings`を読みます。
4. 設定を変えてもう一度試すか、実際のリクエストを送ります。

## 対象になるモデルがない {#no-eligible-model}

ルーターとリクエストの両方に合うモデルがありません。エラーには、候補をなくしたルールが書かれています。次の対応ができます。

- 許可するモデルを増やしてください。
- その種類の出力について、料金の上限を引き上げる。
- 動画を短くする、一般的な縦横比にするなど、条件を緩める。
