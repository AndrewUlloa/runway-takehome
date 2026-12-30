---
outdated: true
title: APIの使い方
summary: どの生成も、同じ3つの手順で進みます。リクエストを送り、タスクを待ち、ファイルをダウンロードします。
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: タスクの各状態の意味
  - /assets/inputs: 送れるファイルとその大きさ
  - /api-details/sdks: 1つのメソッドで結果を待つ
---

## リクエストの流れ {#how-a-request-works}

モデル名と入力を送ります。APIはファイルではなくタスクIDを返します。終わるまでタスクを確認し、できたものをダウンロードします。

```states
# 送るもの
POST: モデルと入力
# Runwayが処理
タスクID: 5秒ごとに確認
# ダウンロード
output: 24～48時間使えるリンク
```

すべてのHTTPリクエストに、次の3つを付けます。SDKは自動で付けます。キーについては[認証](/guides/authentication)をご覧ください。

| | |
| --- | --- |
| アドレス | `https://api.dev.runwayml.com/v1` |
| `Authorization` | `Bearer`と、`RUNWAYML_API_SECRET`のキー |
| `X-Runway-Version` | `2024-11-06` |

## 画像を動画にする {#turn-an-image-into-a-video}

`promptImage`に画像のリンクを入れ、`promptText`で動きを説明します。このサンプルではSeedance 2.5を使います。

::sample image-link-to-video

## リンクの代わりにファイルを送る {#send-a-file-instead-of-a-link}

手元のディスクにある画像は、データURIとしてファイルそのものを送ります。エンコード後のサイズは最大5 MBです。それより大きい場合は、[先にアップロード](/assets/uploads)してください。

::sample image-file-to-video

## テキストだけで始める {#start-from-text-alone}

画像がない場合は`POST /v1/text_to_video`を使います。`promptImage`は入れないでください。使えるのは`POST /v1/image_to_video`だけで、そこでは必須です。

::sample home-text-to-video

## 参照から画像を作る {#make-an-image-from-references}

参照画像ごとに`tag`を付け、プロンプトの中で`@`を付けて呼び出します。ここでは、1枚が被写体、もう1枚がスタイルを決めます。

::sample image-with-references

参照にはファイルも使えます。タグのない画像も、結果のスタイルに影響します。

::sample image-with-file-reference

## リクエストの用途を記録する {#say-what-a-request-was-for}

`team:growth,env:prod`のような`X-Runway-Tags`ヘッダーを付けると、後でクレジットの使用量をチームや環境ごとに分けられます。[リクエストのタグ](/usage/request-tags)をご覧ください。
