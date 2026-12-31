---
title: ベストプラクティス
summary: 確実なツール呼び出しのための、効果的な説明の書き方、パラメータスキーマ、プロンプトのヒント。
type: guide
updated: 2026-12-30
related:
  - /characters/tools/client-tools: UIを操作する、結果を待たないツール。モーダル、画面遷移、ページアクションに使えます。
  - /characters/tools/server-tools: サーバーで実行され、結果が会話に反映されるツール。
---

確実に動くツール定義の書き方、上限の守り方、問題が起きたときのデバッグのヒント。

## 効果的な説明の書き方 {#writing-effective-descriptions}

モデルは、ツールとパラメータの`description`フィールドをもとに、ツールを**いつ**呼び出し、**どの引数**を渡すかを判断します。説明があいまいだと、呼び出しが漏れたり、誤った呼び出しが起きたりします。

```ts ツールを使う場面を具体的に指定する：
// ✅ Good — the model knows exactly when to call this
{
  name: 'check_order_status',
  description: 'Look up a customer order by ID when the user asks about delivery, tracking, or order updates. Returns the current status and estimated arrival date.',
}

// ❌ Bad — too vague for reliable invocation
{
  name: 'check_order_status',
  description: 'Checks orders',
}
```

```ts パラメーターの形式を具体的に指定する：
// ✅ Good — tells the model what to extract from conversation
{
  type: 'string',
  name: 'order_id',
  description: 'The order ID mentioned by the user, typically in the format ORD-12345',
}

// ❌ Bad — leaves the model guessing
{
  type: 'string',
  name: 'id',
  description: 'The ID',
}
```

### 性格の設定で呼び出しを導く {#use-personality-to-guide-invocation}

キャラクターの`personality`フィールドには、ツールをいつ、どのように使うかの指示を含められます。キャラクターが複数のツールを持ち、予測しやすい動作にしたい場合に特に便利です。

```ts TypeScript
await client.realtimeSessions.create({
  model: 'gwm1_avatars',
  avatar: { type: 'custom', avatarId },
  personality: `You are a helpful shopping assistant.

When the user asks about an order, use check_order_status to look up the details before answering.
When the user asks about products, use search_catalog to find relevant items.
Always confirm the order ID before looking it up.`,
  tools: [/* ... */],
});
```

## パラメータスキーマのリファレンス {#parameter-schema-reference}

ツールは`parameters`配列を受け取り、各項目が1つの引数を表します。次の6つの型に対応しています。

### 基本の型 {#basic-types}

| 型 | 説明 | 値の例 |
| - | - | - |
| `string` | テキスト | `"ORD-12345"` |
| `integer` | 整数 | `42` |
| `number` | 小数 | `3.14` |
| `boolean` | 真/偽 | `true` |

各パラメータには`type`、`name`、`description`が必要です。省略可能にするには`required: false`を設定します（既定は`true`）。完全なスキーマは[APIリファレンス](/api)をご覧ください。

### enum付きの文字列 {#string-with-enum}

文字列のパラメータには、値を制限する`enum`を含められます。

```ts TypeScript
{
  type: 'string',
  name: 'priority',
  description: 'Urgency level for the support ticket',
  enum: ['low', 'medium', 'high', 'critical'],
}
```

### 配列 {#array}

配列のパラメータでは、各要素の型を指定します。

```ts TypeScript
{
  type: 'array',
  name: 'tags',
  description: 'Keywords to tag the support ticket with',
  items: { type: 'string' },
}
```

配列の要素には、`string`、`integer`、`number`、`boolean`を使えます。

### オブジェクト {#object}

オブジェクトのパラメータでは、入れ子のプロパティを定義します。各プロパティは、最上位のパラメータと同じスキーマに従います。

```ts TypeScript
{
  type: 'object',
  name: 'address',
  description: 'Shipping address for the order',
  properties: [
    { type: 'string', name: 'street', description: 'Street address' },
    { type: 'string', name: 'city', description: 'City name' },
    { type: 'string', name: 'zip', description: 'ZIP or postal code' },
  ],
}
```

### 完全な例 {#complete-example}

複数の型のパラメータを組み合わせたツールの例です。

::sample session-with-ticket-tool
