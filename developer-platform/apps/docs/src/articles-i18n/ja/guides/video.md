---
title: 画像を動かす
summary: 静止画を送り、動きを説明します。数秒のクリップが返ってきます。
type: guide
updated: 2026-12-30
related:
  - /guides/choose-a-model: 長さ、料金、入力を比べる
  - /assets/inputs: 使える画像の形式とサイズ
  - /errors/task-failures: クリップの生成に失敗したときの対応
---

## 必要なもの {#what-you-need}

- `RUNWAYML_API_SECRET`に設定したキー。まだない場合は、[アカウントを作成](/guides/setup)してください。
- JPEG、PNG、WebPの画像。公開されたHTTPSアドレスにあるもの、または[アップロードしたファイル](/assets/uploads)。

## 画像を渡す {#provide-the-image}

画像が最初のフレームになります。縦横比が違うとAPIが中央から切り抜くため、作りたい動画に近い形の画像を選んでください。ロゴ、透かし、文字が重なった画像は避けます。

## リクエストを送る {#send-the-request}

画像に写っているものではなく、何が動くかを説明します。このサンプルでは、小さくて速いモデルを使います。

::sample quickstart-video

::sample image-to-video

::playground

## クリップを受け取る {#get-the-clip}

APIからタスクIDが返ります。[タスク](/guides/task-lifecycle)が成功すると、`output`に動画のリンクが入ります。

::result

> [!INFO] 出力リンクには期限があります
> リンクは24～48時間で使えなくなります。[ファイル](/assets/outputs)は自分のストレージに保存してください。

## 参照素材で動画を導く {#guide-the-video-with-references}

画像、クリップ、音声を参照素材として使えるモデルもあります。プロンプトの中で、`@hero`や`@Video1`のように`@`を付けて呼び出します。このリクエストでは[PixVerse V7](/models/pixverse_v7)を使います。

::sample reference-everything

## 1つのプロンプトに複数のショットを書く {#write-several-shots-in-one-prompt}

ショットごとに時間を書き、変わらない部分を伝えます。このリクエストでは[Kling 4.0](/models/kling_4)を使います。

::sample multi-shot-prompt

## まずは安く試す {#try-it-cheaply-first}

[Seedance 2.5](/models/seedance2_5)と[Kling 4.5](/models/kling_4_5)では、小さなドラフトを安く作れます。気に入ったものがあれば、そのタスクのIDを使って1080pで仕上げます。

::sample seedance-draft

::sample seedance-finish-draft

ドラフトと完成した動画の両方に料金がかかります。Seedanceのドラフトは7日以内、Klingのドラフトは14日以内に仕上げてください。

## 手持ちの動画を編集する {#edit-a-video-you-have}

[Aleph 2.0](/models/aleph2)は、プロンプトに沿ってクリップを変えます。元の長さとサイズは、1080pまでならそのままです。クリップは2～30秒、毎秒30フレーム以下にします。

::sample video-to-video

[Seedance 2.5](/models/seedance2_5)でもクリップを編集したり、最後のフレームから続きを作ったりできます。`mode`を`edit`または`extend`にします。

::sample seedance-edit

## 自分の演技でキャラクターを動かす {#move-a-character-with-your-own-acting}

[Act-Two](/models/act_two)は、人物の動画の動きをキャラクターに写します。

::sample character-performance

## うまくいかないとき {#if-it-fails}

タスクの`failureCode`を確認します。`ASSET.INVALID`は、画像がモデルに合っていないことを示します。`SAFETY`で始まるコードは、プロンプトまたは画像がブロックされたことを示します。そのほかは[失敗したタスクを直す](/errors/task-failures)をご覧ください。

ターミナルでは、コマンドが`Code:`の後にこのコードを表示します。

タスクが始まらず`402`が返る場合は、組織のクレジットがありません。[クレジットを追加](/console/billing)してから、もう一度送ってください。このステータスは[提案中](/errors/errors#when-credits-run-out)のものです。
