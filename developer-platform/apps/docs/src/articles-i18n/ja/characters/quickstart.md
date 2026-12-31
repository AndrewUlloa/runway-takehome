---
title: クイックスタート
summary: Runwayのキャラクターとビデオ通話するReactアプリを5分で構築します。
type: guide
updated: 2026-12-30
related:
  - /characters/create-your-own: 自分のキャラクターを使う
  - /characters/integration: 既存のアプリに通話を追加する
---

このチュートリアルでは、Runwayのキャラクターとビデオ通話するReactのWebアプリを、5分以内に構築します。

::video IRxGEaap4Wc クイックスタートのチュートリアル

**役立つリンク：**

* [Runway Devアカウント](/sign-up)
* [RunwayアバターSDKのテンプレート](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple)

## 1. Runway Devアカウントを作成する {#1-create-a-runway-dev-account}

[dev.runway.com](/sign-up)でアカウントを作成します。

![Runway Devのログインページ](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/1.png)

ログインすると、上部のバーに「Characters」タブが表示され、いくつかのプリセットのキャラクターがあります。ここでは「Mina」というキャラクターとビデオ通話します。

![Minaが表示されたCharactersタブ](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/2.png)

## 2. 新しいAPIキーを作成する {#2-create-a-new-api-key}

上部のバーの**Manage**タブを開き、右上の**New API key**ボタンをクリックします。

![New API keyボタンのあるManageタブ](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/3.png)

キーに名前を付け、安全な場所にコピーします。ポップアップを閉じると、キーの値は二度と表示されません。必要な場合は、いつでも新しいキーを作成できます。

![APIキー名の入力欄](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/4.png)

![APIキーのコピー用ダイアログ](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/5.png)

## 3. クレジットを追加する {#3-add-credits}

**Manage**タブの左サイドバーで**Billing**をクリックし、アカウントにクレジットを追加します。

![Billingページ](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/6.png)

![クレジットの追加](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/7.png)

## 4. Reactアプリのテンプレートをダウンロードする {#4-download-the-react-app-template}

ターミナルで次のコマンドを実行し、[テンプレート](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple)をローカルディレクトリにコピーします。

::sample start-from-a-characters-template--next-js

## 5. パッケージをインストールする {#5-install-packages}

**Node.js 18以上**を使っていることを確認し、依存関係をインストールします。

```bash ターミナル
npm install
```

## 6. APIキーを設定する {#6-set-your-api-key}

`.env.example`ファイルを`.env`としてコピーし、APIキーを貼り付けます。

::sample set-the-key-as-a-variable--env

## 7. アプリを実行する {#7-run-the-app}

```bash ターミナル
npm run dev
```

サーバーは[http://localhost:3000](http://localhost:3000/)で起動します。Minaのキャラクターをクリックして会話を始めます。

![キャラクターの選択画面](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/8.png)

![ビデオ通話中の画面](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/9.png)

## トラブルシューティング {#troubleshooting}

* **APIキーのエラー：**
  * APIキー全体を正しくコピーしたことを確認してください。キーは`key_`で始まり、その後に128文字の16進数が続きます。
  * キーが有効であることを確認してください。無効化されたキーは拒否されます。
* **クレジットがない場合：** 通話を始める前に、Runway Devアカウントにクレジットがあることを確認してください。

## 次のステップ {#next-steps}

- [独自のキャラクターを作る](/characters/create-your-own)：1枚の画像から独自のキャラクターを作成します。トレーニングは不要です。
