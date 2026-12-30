---
title: クライアントツール
summary: UIを操作する、結果を待たないツール呼び出し。モーダル、オーバーレイ、画面遷移、構築済みのページアクションに使えます。
type: guide
updated: 2026-12-30
related:
  - /characters/tools/server-tools: キャラクターに答えが必要なとき
  - /characters/tools/best-practices: よい説明を書く
---

キャラクターがアクションを実行し、アプリケーションのUIを操作できるようにします。モーダルを開く、状態を更新する、ページを移動する、といった操作ができます。情報パネル、クイズボード、ハイライト、ゲームの状態など、サーバーとの往復が不要な、端末上のあらゆる効果に適しています。

[サーバーツール](/characters/tools/server-tools)とは異なり、クライアントツールはすべてブラウザで実行され、会話に結果を返しません。サーバーのデータをもとにキャラクターに話させる場合は、代わりに[サーバーツール](/characters/tools/server-tools)を使ってください。

## ガイド {#guide}

### 1. ツールを定義する {#1-define-your-tools}

ツールは、`@runwayml/avatars-react/api`の`clientTool`で定義します。各ツールには、名前、説明、引数の[Standard Schema](https://standardschema.dev/)（Zodなど）が必要です。

::sample let-a-character-act-on-the-page--lib-tools-ts

スキーマを渡すと、`useClientEvent`が受け取った引数を実行時に検証します。形式の正しくないイベントは、UIをクラッシュさせずに破棄されます。

### 2. セッションの作成時にツールを渡す {#2-pass-tools-at-session-creation}

サーバーで、セッションの作成時にツールの配列を渡します。

```ts app/api/avatar/session/route.ts
// app/api/avatar/session/route.ts
import RunwayML from '@runwayml/sdk';
import { tools } from '@/lib/tools';

const client = new RunwayML();

export async function POST(request: Request) {
  const { avatarId } = await request.json();

  const { id: sessionId } = await client.realtimeSessions.create({
    model: 'gwm1_avatars',
    avatar: { type: 'custom', avatarId },
    tools,
  });

  // Poll and return credentials (see Building your integration)
  // ...
}
```

### 3. クライアントでイベントを処理する {#3-handle-events-on-the-client}

`AvatarCall`、`AvatarProvider`、`AvatarSession`の中で、フックを使ってツール呼び出しを処理します。

**1つのツール** — `useClientEvent`は、ツールの定義とコールバックを受け取ります。

**すべてのツール** — `useClientEvents`は、すべてのツール呼び出しでコールバックを実行します。

::sample let-a-character-act-on-the-page--components-toolhandlers-tsx

### 4. テストする {#4-test-it}

会話を始めて、「プレミアムプランについて詳しく教えて」のように話しかけてみましょう。キャラクターが話し続けている間に、プランの詳細を示すモーダルが表示されるはずです。

## ページアクション {#page-actions}

SDKには、キャラクターがページを操作するための構築済みツールが含まれています。ボタンのクリック、セクションへのスクロール、要素のハイライトができます。独自のツール定義は不要です。

### サーバーのセットアップ {#server-setup}

`pageActionTools`をインポートし、セッションの作成時に渡します。

::sample let-a-character-act-on-the-page--lib-create-session-ts

両方の配列を展開すると、独自のツールと組み合わせられます。

```ts TypeScript
import { pageActionTools } from '@runwayml/avatars-react/api';
import { tools as clientEventTools } from '@/lib/tools';

tools: [...pageActionTools, ...clientEventTools],
```

### クライアントのセットアップ {#client-setup}

`AvatarCall`の中に`PageActions`コンポーネントを配置します。

::sample let-a-character-act-on-the-page--components-pageactionscall-tsx

これで、キャラクターは`id`または`data-avatar-target`属性で要素を参照できます。

::sample let-a-character-act-on-the-page--page-targets-html

### 利用できるアクション {#available-actions}

| アクション | できること |
| - | - |
| `click` | 対象の要素で`.click()`を呼び出します |
| `scroll_to` | 滑らかなスクロールで対象を表示します |
| `highlight` | 対象の周囲に枠線を点滅表示し、その後消します |

スタイル、設定、高度な使い方は、SDKリポジトリの[`PageActions`のドキュメント](https://github.com/runwayml/avatars-sdk-react#pageactions)をご覧ください。

## 次のステップ {#next-steps}

- [サーバーツール](/characters/tools/server-tools)：サーバーで実行され、結果が会話に反映されるツール。
- [ベストプラクティス](/characters/tools/best-practices)：確実なツール呼び出しのためのパラメータスキーマ、上限、プロンプトのヒント。
- [例：クライアントイベント](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-client-events)：クライアントイベントツールでクイズゲームを構築します。
- [SDKリファレンス](https://github.com/runwayml/avatars-sdk-react)：ツールのイベントとフックに関する完全なSDKドキュメント。
