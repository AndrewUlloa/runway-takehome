---
title: APIの出力形式
summary: Runway Devの出力形式とレスポンスについて説明します。AI生成リクエストで得られる動画、画像、メタデータの扱い方を確認できます。
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: タスクの完了を知る
  - /guides/professional-outputs: ProRes、連番画像、HDRで書き出す
---

タスクが成功すると、`GET /v1/tasks/:id`エンドポイントは次のようなレスポンスを返します。

::sample finished-task

`output`メンバーには、生成結果へのURLが1つ以上含まれます。

これらのURLは一時的なもので、APIにアクセスしてから24～48時間以内に失効します。このエンドポイントのデータをダウンロードし、独自のストレージに保存してください。URLは失効するため、製品で直接公開しないでください。

## HappyWan Primeの4K動画 {#happywan-prime-4k-video}

[HappyWan Primeの4K](/models/happywan_prime#happywan-prime-4k-output)では、SDRとHDRのどちらでも、元の10ビットHEVC（H.265）のMP4が返されます。色のメタデータを保持するため、`output`からファイルをダウンロードしてください。変換タスクは不要です。4KではMOVを選べません。

ビット深度だけではHDRかどうかを判断できません。ファイルの色のメタデータを確認し、HEVC対応のプレーヤーとHDRディスプレイでHDR出力を確認してください。ブラウザのプレビューでは、全範囲を再現できないことがあります。`auto_4k`の場合は、`3840:2160`と決めつけず、返されたファイルから寸法を読み取ってください。

## 3Dメッシュ {#3d-meshes}

Trellis 2（`trellis_2`）、Tripo H3.1（`tripo3d_h3_1`）、Hunyuan 3D 3.1 Pro（`hunyuan_3d_3_1_pro`）は、成功したタスクの`output`配列に1つのGLBメッシュを返します。上記の有効期限の注意に従い、GLBを独自のストレージにダウンロードしてください。

Trellisはテクスチャ付きのメッシュを生成します。TripoとHunyuanは、リクエストの設定に応じて、テクスチャ付きのメッシュまたはテクスチャなしのジオメトリを生成できます。これらのエンドポイントでは、OBJ、FBX、`outputFormat`の選択は利用できません。[3Dメッシュの生成](/guides/models#3d-mesh-generation)をご覧ください。
