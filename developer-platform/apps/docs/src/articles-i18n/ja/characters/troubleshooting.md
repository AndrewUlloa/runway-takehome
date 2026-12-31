---
title: トラブルシューティング
summary: Runway Avatarsの統合をデバッグするためのヒント。
type: guide
updated: 2026-12-30
related:
  - /characters/tools/reference#troubleshooting: ツールが動かないとき
  - /errors/errors: それぞれのHTTPステータスの意味
  - /errors/task-failures: それぞれの失敗コードの意味
---

## デバッグのヒント {#debugging-tips}

### 詳細なログを有効にする {#enable-verbose-logging}

エラーハンドラーを追加して、詳しい情報を取得します。

::sample choose-what-the-call-shows--components-calls-tsx

### セッションの状態を確認する {#check-session-state}

`useAvatarSession`フックを使って、接続の状態を監視します。

::sample choose-what-the-call-shows--components-debuginfo-tsx

### 最小限の構成でテストする {#test-with-minimal-setup}

できるだけ単純な構成でテストして、問題を切り分けます。

```bash React：
npx degit runwayml/avatars-sdk-react/examples/nextjs-simple test-app
cd test-app
npm install
# Add your API key to .env
npm run dev
```

```bash Reactを使わない場合：
npx degit runwayml/avatars-sdk-react/examples/vanilla-js test-app
cd test-app
npm install
# Add your API key to .env
npm run dev
```

統合ガイドの[Reactを使わない場合](/characters/integration#not-using-react)もご覧ください。

サンプルは動くのに統合が動かない場合は、実装を比べて違いを見つけてください。

### Webカメラ、画面共有、権限 {#webcam-screen-share-and-permissions}

Webカメラと画面キャプチャには、[安全なコンテキスト](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts)（HTTPSまたは`localhost`）が必要です。通常のHTTP（`localhost`を除く）では、ブラウザがカメラや画面のキャプチャをまったく提供しないことがあります。

コンポーネントのオプションと例については、React SDKのREADMEの[Webcam & Screen Sharing](https://github.com/runwayml/avatars-sdk-react/blob/main/README.md#webcam--screen-sharing)の節と、[統合ガイド](/characters/integration#webcam-and-screen-sharing)をご覧ください。

## サポートを受ける {#getting-help}

| リソース | 説明 |
| - | - |
| [開発者ポータル](/console/keys) | アバターの管理、ログの表示、ダッシュボードの利用 |
| [SDKリポジトリ](https://github.com/runwayml/avatars-sdk-react) | バグの報告、サンプルの閲覧、リリースの確認 |
| アカウントのサポート | サポートについては、Runwayのアカウントマネージャーにご連絡ください |

問題を報告する際は、次の情報を含めてください。

* ブラウザとバージョン
* SDKのバージョン（`npm list @runwayml/avatars-react`または`npm list @runwayml/avatars`）
* ブラウザのコンソールのエラーメッセージ
* セッションID（わかる場合）
* 再現手順
