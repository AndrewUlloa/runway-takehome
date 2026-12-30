---
title: APIスタートガイド
summary: Runway DevでAI動画を生成する方法を学びましょう。手順に沿って、Runwayをはじめ、ByteDance、Kling、OpenAI、Alibabaなどの主要なラボのモデルをアプリに統合できます。
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: タスクの各状態の意味
  - /assets/inputs: 送れるファイルとその大きさ
  - /api-details/sdks: 1つのメソッドで結果を待つ
---

始める前に、[Runway Devアカウント](/guides/setup)を作成する必要があります。

## APIとやり取りする {#talking-to-the-api}

[プレイグラウンド](/playground)でコードをテストするか、以下の例に従って始められます。

**動画を生成する**

この例では、`seedance2_5`モデルを使い、`A timelapse on a sunny day with clouds flying by`というテキストプロンプトで画像から動画を生成します。アプリに組み込むときは、`promptImage`を画像のURLに、`promptText`を独自のテキストプロンプトに置き換えてください。

**Node**

まず、Runway SDKをインストールします。npmでインストールできます。

```sh ターミナル
npm install --save @runwayml/sdk
```

コードでSDKをインポートし、リクエストを送れるようになりました。

::sample image-link-to-video

**Python**

まず、Runway SDKをインストールします。pipでインストールできます。

```sh ターミナル
pip install runwayml
```

コードでSDKをインポートし、リクエストを送れるようになりました。

```python Python
from runwayml import RunwayML, TaskFailedError

client = RunwayML()

# Create a new image-to-video task using the "seedance2_5" model
try:
  task = client.image_to_video.create(
    model='seedance2_5',
    # Point this at your own image file
    prompt_image='https://upload.wikimedia.org/wikipedia/commons/8/85/Tour_Eiffel_Wikimedia_Commons_(cropped).jpg',
    prompt_text='A timelapse on a sunny day with clouds flying by',
    ratio='1280:720',
    duration=5,
  ).wait_for_task_output()

  print('Task complete:', task)
except TaskFailedError as e:
  print('The video failed to generate.')
  print(e.task_details)
```

**cURL**

まだコードを書く準備ができていない場合は、cURLでAPIをテストできます。

```sh cURL
# Replace the example URL below with your own image URL
curl -X POST https://api.dev.runwayml.com/v1/image_to_video \
  -d '{
    "promptImage": "https://upload.wikimedia.org/wikipedia/commons/8/85/Tour_Eiffel_Wikimedia_Commons_(cropped).jpg",
    "promptText": "A timelapse on a sunny day with clouds flying by",
    "model": "seedance2_5",
    "ratio": "1280:720",
    "duration": 5
  }' \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

このコマンドは、「seedance2_5」モデルを使って、画像から動画への生成タスクを開始します。ターミナルに、タスクIDを含むJSONレスポンスが表示されます。このIDを使ってタスクのステータスを取得できます。

### base64エンコードした画像をデータURIでアップロードする {#uploading-base64-encoded-images-as-data-uris}

外部のURLを指定する代わりに、base64エンコードした画像を（データURIとして）アップロードすることもできます。ローカルの画像ファイルを扱っていて、画像のアップロードのための余分なネットワークの往復を避けたい場合に便利です。

それには、`promptImage`フィールドに、URLの代わりにbase64エンコードした画像の文字列をデータURIとして渡します。ファイルの種類とサイズの上限について詳しくは、[入力](/assets/inputs)のページをご覧ください。

::sample image-file-to-video

### テキストから動画へ（入力画像なし） {#text-to-video-without-an-input-image}

Seedance 2.5は、入力画像なしで、テキストだけから動画を生成することもできます。テキストのみのリクエストは`POST /v1/text_to_video`（Nodeでは`client.textToVideo`、Pythonでは`client.text_to_video`）に送ります。`POST /v1/image_to_video`には`promptImage`が必要です。

::sample home-text-to-video

**画像を生成する**

この例では、`gen4_image`モデルを使い、絵画「星月夜」の画風でエッフェル塔の画像を生成します。エッフェル塔と「星月夜」の参照画像を渡し、`promptText`で、エッフェル塔を「星月夜」の画風で描くように指定します。テキストプロンプトでは、参照画像の`tag`を使った@メンションの構文で参照画像を指定できます。

::sample image-with-references

**cURL**

まだコードを書く準備ができていない場合は、cURLでAPIをテストできます。

```sh cURL
# Replace the example URL below with your own image URL
curl -X POST https://api.dev.runwayml.com/v1/text_to_image \
  -d '{
    "promptText": "@EiffelTower painted in the style of @StarryNight",
    "model": "gen4_image",
    "ratio": "1920:1080",
    "referenceImages": [
      {
        "uri": "https://upload.wikimedia.org/wikipedia/commons/8/85/Tour_Eiffel_Wikimedia_Commons_(cropped).jpg",
        "tag": "EiffelTower"
      },
      {
        "uri": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/1513px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg",
        "tag": "StarryNight"
      }
    ]
  }' \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

### base64エンコードした画像をデータURIでアップロードする {#uploading-base64-encoded-images-as-data-uris-1}

外部のURLを指定する代わりに、base64エンコードした画像を（データURIとして）アップロードすることもできます。ローカルの画像ファイルを扱っていて、画像のアップロードのための余分なネットワークの往復を避けたい場合に便利です。

それには、`referenceImage`オブジェクトの`uri`に、URLの代わりにbase64エンコードした画像の文字列をデータURIとして渡します。ファイルの種類とサイズの上限について詳しくは、[入力](/assets/inputs)のページをご覧ください。

この例では、`gen4_image`モデルを使い、カメラのほうを向いたウサギの画像を生成します。ウサギの参照画像を渡し、`promptText`で@メンションの構文を使って参照します。さらに、タグのない参照画像も渡し、モデルが出力画像のスタイルに使えるようにします。

::sample image-with-file-reference

## リクエストのタグ {#request-tags}

`X-Runway-Tags`ヘッダーでカスタムタグを設定すると、リクエストのクレジットをチーム、環境、プロジェクトなどに割り当てられます。

```sh リクエストのタグ
-H "X-Runway-Tags: team:growth,env:prod"
```

SDKでは、リクエストのオプション（Nodeでは`headers`、Pythonでは`extra_headers`）でこのヘッダーを渡します。タグのルールと、クレジットの使用状況からラベルを読み取る方法は、[リクエストのタグ](/usage/request-tags)をご覧ください。

## その他のリソース {#additional-resources}

* **[Runway Skillsリポジトリ](https://github.com/runwayml/skills)** - Runway Dev用のツール、コード例、エージェントスキル
