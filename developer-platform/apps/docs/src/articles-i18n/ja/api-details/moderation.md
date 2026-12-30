---
title: コンテンツモデレーションシステム
summary: API利用時のRunwayのコンテンツモデレーションについて説明します。安全に関するガイドライン、モデレーションポリシー、責任あるAI利用のベストプラクティスを確認できます。
type: policy
updated: 2026-12-30
related:
  - /errors/task-failures: SAFETYコードを調べる
  - /policies/warnings-and-appeals: 利用停止になったときの対応
  - /policies/usage-rules: モデルごとに異なるルール
---

Runwayはプラットフォームの安全性を重視しています。そのため、一部のAPIリクエストはモデレーションの対象になります。

モデレーションの対象となるリクエストが多すぎる場合、アカウントを停止します。停止を避けるため、必要に応じてAPIを呼び出す前に独自のモデレーションを追加してください。

## 信頼と安全への取り組み {#approach-to-trust-safety}

ヘルプセンターの[信頼と安全への取り組み](https://help.runwayml.com/hc/en-us/articles/17944787368595-Runway-s-approach-to-trust-safety)をご覧ください。

### モデレーション対象のコンテンツカテゴリ {#moderated-content-categories}

ヘルプセンターの[コンテンツモデレーションに関するFAQ](https://help.runwayml.com/hc/en-us/articles/21745792516371-Why-is-my-input-getting-content-moderated-and-what-types-of-content-are-blocked)をご覧ください。

### モデレーション対象のコンテンツの種類 {#moderated-content-types}

Runwayのモデレーションでは、リクエストのすべての要素を評価します。そのため、画像とテキストプロンプトのどちらかが違反している場合でも、リクエストがモデレーションの対象になることがあります。

## モデレーションの影響 {#moderation-implications}

### 推奨されるモデレーション方法 {#recommended-moderation-approach}

[ブロック対象のカテゴリ](https://help.runwayml.com/hc/en-us/articles/21745792516371-Why-is-my-input-getting-content-moderated-and-what-types-of-content-are-blocked)を確認し、独自のモデレーションが必要か、必要な場合はどのようなものかを判断することをおすすめします。

APIへの各呼び出しでは、既定で`auto`のモデレーションレベルが使われます。認識可能な著名人を含む生成の防止を緩やかにしたい場合は、画像または動画生成のAPIリクエストに`contentModeration`オブジェクトを追加してください。詳しくは[APIリファレンス](/api/image-to-video)をご覧ください。

### モデレーションされた生成の費用 {#cost-of-moderated-generations}

モデレーションされた生成にも、成功した生成と同じクレジットがかかります。

### アカウントの停止 {#account-suspension}

モデレーションの対象となるリクエストが多すぎるアカウントは停止されます。[アカウント停止に対する異議申し立てはこちら](https://help.runwayml.com/hc/en-us/articles/21667383978003-How-can-I-appeal-my-account-s-suspension)から行えます。必ず、開発者ポータルのログインに紐づくメールアカウントから送信してください。

## モデレーション時のAPIレスポンス {#moderation-api-responses}

リクエストがモデレーションされた場合、タスクのステータスのレスポンスで`"status":"FAILED"`が返されます。

モデレーションの詳細は、`"failure"`フィールドと`"failureCode"`フィールドに表示されます。
