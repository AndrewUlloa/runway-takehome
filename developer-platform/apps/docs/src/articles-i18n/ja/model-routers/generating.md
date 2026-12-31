---
title: Model Router経由の生成
summary: 設定IDを使ってRunwayのModel Routerエンドポイントを呼び出し、動画、画像、音声の生成を適切なモデルにルーティングします。レスポンスのメタデータの読み取り、HTTPのドライランによる検証、対象となるモデルがないエラーの対処についても説明します。
type: guide
updated: 2026-12-30
related:
  - /model-routers/configuration: ルーターが選べるモデルを変える
  - /guides/task-lifecycle: 結果を待つ
  - /errors/troubleshooting: 失敗したリクエストを直す
---

[設定を作成](/model-routers/configuration)したら、モダリティに合った生成エンドポイントを、`configId`フィールドの設定IDと、モデルに依存しない`input`ペイロードを使って呼び出し、生成をルーティングします。

| モダリティ | エンドポイント |
| - | - |
| 動画 | `POST /v1/generate/video` |
| 画像 | `POST /v1/generate/image` |
| 音声 | `POST /v1/generate/audio` |

ルーターは、そのモダリティの対象モデルに絞り込み、最適化の優先度に従って1つを選び、出力を生成して、選んだモデルのメタデータとともに結果を返します。

## 動画を生成する {#generate-video}

`configId`フィールドに設定IDを渡し、生成のオプションを`input`に入れます。`model`は指定しません。ルーターが選びます。

::sample router-video

**cURL**

まだコードを書く準備ができていない場合は、cURLでAPIをテストできます。

```sh cURL
# Replace the config ID and example URL below with your own
curl -X POST https://api.dev.runwayml.com/v1/generate/video \
  -d '{
    "configId": "preview-fast",
    "input": {
      "referenceImages": [
        {
          "uri": "https://upload.wikimedia.org/wikipedia/commons/8/85/Tour_Eiffel_Wikimedia_Commons_(cropped).jpg",
          "role": "first"
        }
      ],
      "promptText": "A timelapse on a sunny day with clouds flying by",
      "aspectRatio": "16:9",
      "duration": 5
    }
  }' \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

## 画像を生成する {#generate-image}

動画と同じく、`configId`と`input`オブジェクトを使います。画像の`input`のフィールドは、`promptText`、省略可能な`referenceImages`、`aspectRatio`、`resolution`、`outputCount`などです。完全なスキーマは[APIリファレンス](/api/routed-image)をご覧ください。

::sample router-image

## 音声を生成する {#generate-audio}

音声には`POST /v1/generate/audio`を使います。`input.type`には、`speech`（`promptText`を台本として読み上げる）、`audio`（`promptText`を求める音の説明として扱う）、`music`（`promptText`を楽曲やインストゥルメンタルの説明として扱う）のいずれかを設定します。省略可能なフィールドは種類によって異なります。`voice`は読み上げる声を選び、`referenceAudios`と`loop`は`audio`にのみ適用されます。`duration`には、`audio`では0.5～30秒、`music`では3～600の整数の秒数を指定します。[APIリファレンス](/api/routed-audio)をご覧ください。

::sample router-audio

## レスポンスを理解する {#understand-the-response}

成功したレスポンスには必ず、ルーティングの判断を説明するメタデータが含まれます。動作をデバッグし、モデルが選ばれた理由を確認できます。

* 実際に使われた**モデル**。
* 適用された**設定ID**。
* 有効だった**最適化の優先度**。
* 生成に**実際にかかった費用**（クレジット単位）。

ルーターが選んだモデルに対して、そのモデルの標準料金で請求されます。モデルごとの料金は[料金](/guides/pricing)をご覧ください。

## ドライランで検証する {#validate-with-a-dry-run}

現在は、APIまたは開発者ポータルからModel Routerのリクエストをドライランできます。SDKも近日中に対応予定です。ドライランを使うと、生成やクレジットの請求なしで、ルーティングの判断をテストできます。それには、`dryRun: true`を指定して生成エンドポイントを呼び出します（curlなどのHTTPクライアントを使用）。

::sample router-dry-run

ドライランは、実際の生成と同じ形式のメタデータを返します。使われるモデル、適用される設定IDと優先度、現在の料金に基づく**見積もり**費用が含まれます。ただし、アセットの生成、保存、返却は行われず、生成として請求されることもありません。リクエストと設定の組み合わせで[対象となるモデルがないエラー](#no-eligible-model)になる場合、ドライランも同じエラーを返すため、実際の呼び出しの結果を正確に確認できます。

> [!NOTE] ヒント
> ドライランのリクエストにも、APIの標準のレート制限が適用されます。

## ツールのループを組み立てる {#compose-a-tool-loop}

エージェントや自動化で確実に使えるパターン：

1. `POST /v1/routers`で設定を作成または更新します（または既存のIDの設定項目を部分的に更新します）。
2. 必要に応じて、本番で使うモダリティのエンドポイント（`/v1/generate/video`、`/v1/generate/image`、`/v1/generate/audio`）で、使う予定の`input`をそのまま使い、HTTPの`dryRun: true`でドライランします。
3. `routing.model`、`routing.estimatedCost`、`routing.resolvedSettings`を確認し、モデルや費用が意図と違う場合は、設定または入力を調整します。
4. 本番の生成エンドポイントを呼び出し（SDKの`generate.video.create`、`generate.image.create`、`generate.audio.create`、または`dryRun`なしのHTTP）、タスクの完了を待ちます（`waitForTaskOutput` / `wait_for_task_output`、または`GET /v1/tasks/:id`のポーリング）。
5. [対象となるモデルがない](#no-eligible-model)エラーの場合は、許可リストを広げる、そのモダリティのクレジットの上限を引き上げる、縦横比や長さの条件を緩めるなどしてから、もう一度ドライランします。

`dryRun`以外は、ドライランと本番のペイロードを同一にしてください。そうすれば、確認したルーティングの判断と、請求される内容が一致します。

## 対象になるモデルがない {#no-eligible-model}

設定の制約とリクエストの両方を満たすモデルがないと、リクエストは失敗することがあります。エラーは、対象のモデルをなくした制約を示します。たとえば、1回の生成あたりの最大クレジット数とリクエストした長さの組み合わせでは、対象となるモデルが残らない場合です。

解決するには、開発者ポータルで設定を更新し、制約を調整します。多くの場合、有効なモデルを追加するか、そのモダリティの1回の生成あたりの最大クレジット数を引き上げます。利用できる設定は、[Model Routerの設定](/model-routers/configuration)をご覧ください。
