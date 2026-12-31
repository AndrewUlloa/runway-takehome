---
title: 利用できるAIモデル
summary: Runway Devで利用できるAIモデルをご覧ください。アプリケーションで動画や画像を作成するための、Gen-4.5と、ほかの主要なラボのモデルを紹介します。
type: reference
updated: 2026-12-30
related:
  - /guides/choose-a-model: 作りたいものから選ぶ
  - /guides/pricing: すべての料金を1か所で見る
  - /model-routers: リクエストごとにRunwayに選んでもらう
---

APIは以下のモデルに対応しています。モデルごとの費用は[料金](/guides/pricing)をご覧ください。Runway Devで構築を始めるには、[アカウントを作成](/sign-up)してください。

HDR、制作パイプライン向けの形式、既存の動画の高解像度化については、[プロ向けの出力](/guides/professional-outputs)で説明しています。

> [!NOTE] モデル選びを任せたい場合
> [Model Router](/model-routers)を使うと、費用、レイテンシー、品質の優先度に基づいて、各リクエストが利用可能な最適なモデルに自動的にルーティングされます。追加料金はかかりません。

::models

## 3Dメッシュの生成 {#3d-mesh-generation}

Trellis 2（`trellis_2`）、Tripo H3.1（`tripo3d_h3_1`）、Tripo H3.5（`tripo3d_h3_5`）、Hunyuan 3D 3.1 Pro（`hunyuan_3d_3_1_pro`）は、GLBメッシュを生成します。リクエストを送信し、成功するまで`GET /v1/tasks/:id`をポーリングして、`output`からメッシュをダウンロードします。[3D入力の要件](/assets/inputs#3d-mesh-inputs)、[出力の扱い](/assets/outputs#3d-meshes)、[料金](/guides/pricing#3d-generation-pricing)をご覧ください。

| モデル | テキストからメッシュへ | 画像からメッシュへ |
| - | - | - |
| Trellis 2 | 非対応 | `imageUri` 1つ |
| Tripo H3.1 | `promptText`（最大1,024文字） | 1–4 `referenceImages` |
| Tripo H3.5 | `promptText`（最大1,024文字） | 1–4 `referenceImages` |
| Hunyuan 3D 3.1 Pro | `promptText`（最大1,024文字） | 1–8 `referenceImages` |

テキストには`POST /v1/text_to_mesh`、画像には`POST /v1/image_to_mesh`を使います。テキストプロンプトと参照画像を組み合わせないでください。

たとえば、Trellis 2では次の本文を`POST /v1/image_to_mesh`に送ります。

::sample trellis-mesh

Trellis 2は、`resolution`に512、1024（既定）、1536、`textureSize`に1024、2048（既定）、4096を受け取ります。これらは出力画像の寸法ではなく、形状とテクスチャを制御します。`decimationTarget`は5,000～2,000,000（既定は500,000）、`remesh`の既定は`true`です。

TripoとHunyuanでは、代わりに`referenceImages`を使います。

::sample mesh-from-two-views

Tripo H3.1は、オプションのテクスチャとPBRマテリアル（どちらも既定で有効）、`standard`または`detailed`のテクスチャ品質と形状品質（どちらも既定は`standard`）、オプションの`faceLimit`（1,000から、標準の形状では1,500,000、詳細な形状では2,000,000まで）に対応しています。テクスチャなしの形状を生成するには、`texture`と`pbr`の両方を`false`に設定します。

Tripo H3.5は同じオプションに対応していますが、違いが3つあります。`textureQuality`は`extreme`も受け取ります。`faceLimit`は、標準の形状では2,000,000、詳細な形状では5,000,000まで指定できます。`upscale`（既定は`false`）は、生成の前に、参照画像、またはテキストプロンプトから生成された中間画像を高解像度化します。どちらのバージョンも`autoSize`を受け取り、画像からメッシュへの生成では`textureAlignment`（`original_image`または`geometry`）と`orientation`（`default`または`align_image`）も受け取ります。

Hunyuanは`generateType: "Normal"`（テクスチャあり、既定）または`"Geometry"`（テクスチャなし）に対応しています。`enablePbr`の既定は`false`で、`Normal`が必要です。`faceCount`は40,000～1,500,000（既定は500,000）です。
