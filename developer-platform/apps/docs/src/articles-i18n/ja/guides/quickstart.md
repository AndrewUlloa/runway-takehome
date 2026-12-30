---
title: クイックスタート
summary: Runway Devで最初の生成を行いましょう。コーディングエージェントで設定するか、Runway CLIをインストールしてターミナルから生成します。
type: quickstart
updated: 2026-12-30
related:
  - /guides/using-the-api: Runway Devで最初の生成を行う
  - /guides/models: 利用できるモデルと詳細を見る
  - /guides/pricing: モデルごとの料金
  - /api: APIの使い方を読む
---

このクイックスタートでは、新しいRunway Devアカウントから最初の生成まで進みます。ツールを選び、APIキーを保存し、クレジットを追加して、画像を生成し、その画像を動画にします。所要時間は約5分です。

## 最速の始め方: コーディングエージェントを使う {#quickest-start-use-a-coding-agent}

コーディングエージェントに、このクイックスタート全体を案内するよう頼みます。

```text Prompt
Read https://docs.dev.runwayml.com/guides/quickstart.md and walk me through the quickstart steps.
```

## ツールを選ぶ {#choose-your-tool}

### CLI（推奨） {#cli-recommended}

Runway CLIは、最も簡単ですばやく始められる方法です。1回の生成は1つのコマンドで済みます。

macOSとLinuxの場合:

::sample install--command-line-homebrew

Node 20以降が必要です。

::sample install--command-line-npm

単体の実行ファイルやほかのインストール方法は、[CLIのインストールガイド](https://github.com/runwayml/cli#installation)をご覧ください。

### Node {#node}

Node SDKを使って、JavaScriptやTypeScriptのアプリまたはスクリプトからRunwayを呼び出します。インストールします。

::sample install--typescript-and-javascript

### Python {#python}

Python SDKを使って、PythonのアプリまたはスクリプトからRunwayを呼び出します。インストールします。

::sample install--python

### cURL {#curl}

どの言語からでも、自分でHTTPリクエストを送信できます。インストールは不要です。

## 1. APIキーを保存する {#1-save-your-api-key}

[開発者ポータル](/console/keys)でキーを作成します。キーは一度しか表示されないため、必ずコピーして、シークレット管理ツールかパスワードマネージャーに保存してください。

### CLIを使う場合 {#with-the-cli}

次のコマンドを実行し、キーを貼り付けてEnterキーを押します。

::sample save-your-api-key--command-line

キーは画面に表示されず、シェルの履歴にも残りません。CLIはキーを確認し、以降のコマンドで使えるようにコンピューターのプロファイルに保存して、クレジット残高を表示します。

ターミナルに`RUNWAYML_API_SECRET`がすでに設定されている場合、CLIは保存したキーではなくそのキーを使います。

### Node、Python、cURLを使う場合 {#with-node-python-or-curl}

自分のターミナルで、プロジェクトのフォルダからキーを`.env`ファイルに保存し、そのファイルをgitに含めないようにします。

次のコマンドを実行し、キーを貼り付けてEnterキーを押します。キーは画面に表示されず、シェルの履歴にも残りません。

::sample save-your-api-key--macos-and-linux

PowerShellで次のコマンドを実行し、キーを貼り付けてEnterキーを押します。キーは画面に表示されません。

::sample save-your-api-key--windows

## 2. クレジットを追加する {#2-add-credits}

開発者ポータルの[請求](/console/billing)タブでクレジットを追加します。

クレジット残高はいつでも確認できます。

::sample check-your-sign-in-and-credits--command-line

## 3. 画像を生成する {#3-generate-an-image}

### CLI（推奨） {#image-cli}

モデルを指定して`generate`コマンドを使います。CLIは画像の生成が終わるまで待ち、現在のフォルダに`penguin.png`として保存します。同じ名前のファイルは置き換えられます。

```sh Terminal
runway generate --model seedream5_flash --prompt-text "An emperor penguin standing on snowy ice in bright polar daylight, wildlife documentary photography" --ratio 1024:1024 -o penguin.png
```

### Node {#image-node}

次のコードを`image.mjs`として保存します。

```js image.mjs
import RunwayML from '@runwayml/sdk';

const client = new RunwayML();

const task = await client.textToImage
  .create({
    model: 'seedream5_flash',
    promptText: 'An emperor penguin standing on snowy ice in bright polar daylight, wildlife documentary photography',
    ratio: '1024:1024',
  })
  .waitForTaskOutput();

console.log(task.output[0]);
```

実行します。`--env-file`は`.env`からキーを読み込みます（Node 20.6以降）。

```sh Terminal
node --env-file=.env image.mjs
```

### Python {#image-python}

次のコードを`image.py`として保存します。

```python image.py
from dotenv import load_dotenv
from runwayml import RunwayML

load_dotenv()  # loads the key from .env
client = RunwayML()

task = client.text_to_image.create(
  model='seedream5_flash',
  prompt_text='An emperor penguin standing on snowy ice in bright polar daylight, wildlife documentary photography',
  ratio='1024:1024',
).wait_for_task_output()

print(task.output[0])
```

実行します。

```sh Terminal
python image.py
```

### cURL {#image-curl}

`.env`からシェルにキーを読み込み、タスクを開始します。

```sh Terminal
source .env

curl -X POST https://api.dev.runwayml.com/v1/text_to_image \
  -d '{
    "model": "seedream5_flash",
    "promptText": "An emperor penguin standing on snowy ice in bright polar daylight, wildlife documentary photography",
    "ratio": "1024:1024"
  }' \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

次に、応答の`id`でタスクを確認します。

```sh Terminal
curl https://api.dev.runwayml.com/v1/tasks/YOUR_TASK_ID \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

## 4. 画像を動画にする {#4-turn-the-image-into-a-video}

ステップ3の画像を動画の最初のフレームとして使います。

### CLI（推奨） {#video-cli}

ステップ3の`penguin.png`ファイルを渡すと、CLIがアップロードします。この動画モデルは複数のエンドポイントに対応しているため、`image-to-video`を指定します。

```sh Terminal
runway generate image-to-video --model seedance2_5_flash --prompt-image penguin.png --prompt-text "The penguin waddles to the edge of the ice and dives into the ocean with a splash" --ratio 960:960 --duration 5 -o penguin.mp4
```

CLIは動画の生成が終わるまで待ち、`penguin.mp4`として保存します。同じ名前のファイルは置き換えられます。

### Node {#video-node}

次のコードを`video.mjs`として保存します。

```js video.mjs
import RunwayML from '@runwayml/sdk';

const client = new RunwayML();

const task = await client.imageToVideo
  .create({
    model: 'seedance2_5_flash',
    promptImage: process.argv[2], // the image link from step 3
    promptText: 'The penguin waddles to the edge of the ice and dives into the ocean with a splash',
    ratio: '960:960',
    duration: 5,
  })
  .waitForTaskOutput();

console.log(task.output[0]);
```

実行します。`IMAGE_URL`をステップ3で表示されたリンクに置き換え、引用符はそのまま残します。

```sh Terminal
node --env-file=.env video.mjs "IMAGE_URL"
```

### Python {#video-python}

次のコードを`video.py`として保存します。

```python video.py
import sys

from dotenv import load_dotenv
from runwayml import RunwayML

load_dotenv()
client = RunwayML()

task = client.image_to_video.create(
  model='seedance2_5_flash',
  prompt_image=sys.argv[1],  # the image link from step 3
  prompt_text='The penguin waddles to the edge of the ice and dives into the ocean with a splash',
  ratio='960:960',
  duration=5,
).wait_for_task_output()

print(task.output[0])
```

実行します。`IMAGE_URL`をステップ3で表示されたリンクに置き換え、引用符はそのまま残します。

```sh Terminal
python video.py "IMAGE_URL"
```

### cURL {#video-curl}

`IMAGE_URL`を、ステップ3で完了したタスクの画像リンクに置き換え、引用符はそのまま残します。

```sh Terminal
curl -X POST https://api.dev.runwayml.com/v1/image_to_video \
  -d '{
    "model": "seedance2_5_flash",
    "promptImage": "IMAGE_URL",
    "promptText": "The penguin waddles to the edge of the ice and dives into the ocean with a splash",
    "ratio": "960:960",
    "duration": 5
  }' \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

## 次のステップ {#next-steps}

- [APIを使う](/guides/using-the-api)
- [モデル](/guides/models)
- [料金](/guides/pricing)
- [APIリファレンス](/api)
- [Runway CLI](https://github.com/runwayml/cli)
