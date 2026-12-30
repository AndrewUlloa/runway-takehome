---
title: サーバーツール
summary: 戻り値が会話に反映される、サーバー側のツール呼び出し。キャラクターが実際のデータをもとに話せるようになります。
type: guide
updated: 2026-12-30
related:
  - /characters/tools/client-tools: ページだけを変えればよいとき
  - /characters/tools/reference: 上限と解決方法
---

キャラクターを外部のデータやシステムに接続します。サーバーツールを使うと、最新のデータの取得、APIの呼び出し、データベースの照会ができます。結果は会話に反映されるため、キャラクターは実際の情報をもとに話せます。

[クライアントツール](/characters/tools/client-tools)とは異なり、サーバーツールはLLMに結果を返します。サーバー側の認証、データベースの検索、キャラクターの次の発言に影響するデータが必要な場合に使ってください。

## ガイド {#guide}

### 1. セッションの作成時にツールを宣言する {#1-declare-tools-at-session-creation}

サーバーで、セッションの作成時に`backend_rpc`ツールを宣言します。

::sample session-with-tools

### 2. RPCハンドラーをセットアップする {#2-set-up-the-rpc-handler}

[`@runwayml/avatars-node-rpc`](https://github.com/runwayml/avatars-node-rpc)を使ってRPCハンドラーを接続します。APIキーとセッションIDを渡すと、パッケージが`/connect_backend`を呼び出し、自動的にルームに参加します。

::sample answer-a-character-s-server-tools--server-tools-ts

すでに自分で`/connect_backend`を呼び出している場合は、代わりに取得済みの認証情報を渡します。

```ts TypeScript
const handler = await createRpcHandler({
  credentials: {
    url: 'wss://livekit.example.com',
    token: '<jwt>',
    roomName: '<room-name>',
  },
  tools: {
    check_order_status: async (args) => {
      const order = await db.orders.find(String(args.order_id));
      return { status: order.status, eta: order.eta };
    },
  },
});
```

### 3. テストする {#3-test-it}

会話を始めて、「注文番号12345の状況を教えてください」のように質問してみましょう。ハンドラーが実行され、キャラクターが返されたデータをもとに「ご注文の商品は発送済みです。5月7日までに届く予定です」のように答えます。

ハンドラーのすべてのオプションは、[`@runwayml/avatars-node-rpc`のREADME](https://github.com/runwayml/avatars-node-rpc#api)をご覧ください。

## タイムアウト {#timeout}

サーバーツールは、キャラクターがハンドラーの応答を待つ時間を制御する`timeoutSeconds`フィールドを受け取ります。

| 設定 | 値 |
| - | - |
| 既定 | **4秒** |
| 最小 | 1秒 |
| 最大 | 8秒 |

タイムアウトまでにハンドラーが応答しない場合、ツール呼び出しは失敗とみなされ、キャラクターは結果なしで会話を続けます。

想定されるハンドラーのレイテンシーに少し余裕を加えたタイムアウトを選んでください。バックエンドが外部のAPIを呼び出す必要がある場合は、既定値より長くすることを検討してください。

::sample session-with-weather-tool

## エラー処理 {#error-handling}

ツールのハンドラーが**エラーをスローする**と、エラーメッセージがワーカーに返されます。モデルはタイムアウトまで待たずに、失敗したことを伝えられます。

```ts TypeScript
tools: {
  check_order_status: async (args) => {
    const order = await db.orders.find(String(args.order_id));
    if (!order) {
      throw new Error('Order not found');
    }
    return { status: order.status, eta: order.eta };
  },
},
```

その他の注意点：

* **セッションごとに1つのハンドラー** — APIでは、セッションごとのバックエンドRPC接続は1つに制限されています。2回目の`/connect_backend`の呼び出しは拒否されます。
* **切断の処理** — セッションの途中でハンドラーが切断されると、保留中のRPC呼び出しはタイムアウトします。`onDisconnected`コールバックで検出できます。

## クライアントイベントと組み合わせる {#combining-with-client-events}

同じセッションで、サーバーツールと[クライアントツール](/characters/tools/client-tools)の両方を使えます。`tools`配列で両方の種類のツールを宣言します。

```ts TypeScript
import { openModalTool } from '@/lib/tools';

await client.realtimeSessions.create({
  model: 'gwm1_avatars',
  avatar: { type: 'custom', avatarId },
  tools: [
    openModalTool,
    {
      type: 'backend_rpc',
      name: 'check_order_status',
      description: 'Look up a customer order',
      parameters: [
        { type: 'string', name: 'order_id', description: 'The order ID' },
      ],
    },
  ],
});
```

クライアントでは、通常どおりクライアントイベントを購読します。サーバーでは、バックエンドツール用のRPCハンドラーを接続します。

## 次のステップ {#next-steps}

- [クライアントツール](/characters/tools/client-tools)：UIを操作する、結果を待たないツール。モーダル、画面遷移、ページアクションに使えます。
- [ベストプラクティス](/characters/tools/best-practices)：確実なツール呼び出しのためのパラメータスキーマ、上限、プロンプトのヒント。
- [例：RPCの天気アシスタント](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-rpc-weather)：バックエンドRPCツールを使った天気アシスタント。
- [SDKリファレンス](https://github.com/runwayml/avatars-node-rpc)：Node RPCハンドラーの完全なドキュメント。
