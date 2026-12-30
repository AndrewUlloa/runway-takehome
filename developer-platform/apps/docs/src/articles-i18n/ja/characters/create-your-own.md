---
title: 独自のキャラクターを作る
summary: 画像1枚で独自のRunwayキャラクターを作り、5分でビデオ通話できます。
type: guide
updated: 2026-12-30
related:
  - /characters/custom-voice: 専用の声を付ける
  - /characters/documents: 製品について教える
  - /characters/concepts#creating-a-character: 同じことをコードで行う
---

このチュートリアルでは、独自のキャラクターを作成し、Reactアプリでビデオ通話を行います。

必要なのはキャラクターの画像1枚だけで、すぐに通話を始められます。トレーニングは不要です。

::video mXsi2ViqWP0 独自のキャラクターを作るチュートリアル

**役立つリンク：**

* [Runway Devアカウント](/sign-up)
* [RunwayアバターSDKのテンプレート](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple)

## 1. Runway Devアカウントを作成する {#1-create-a-runway-dev-account}

[dev.runway.com](/sign-up)でアカウントを作成します。

![Runway Devのログインページ](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/1.png)

ログインすると、上部のバーに「Characters」タブが表示されます。

## 2. 独自のキャラクターを作成する {#2-create-your-own-character}

「Create a Character」ボタンをクリックします。

![Create a CharacterボタンのあるCharactersタブ](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/2.png)

![アバターの作成フォーム](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/10.png)

### 2-1. キャラクターの画像をアップロードする {#2-1-upload-a-character-image}

よいキャラクター画像を選ぶためのヒントを紹介します。

* 照明のよい、正面を向いた高品質な写真を使う
* 顔がはっきり見え、中央に配置されるようにする
* 複数の人物や遮るものが写った画像は避ける
* 推奨：縦横比16:9

![キャラクター画像のアップロード](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/11.png)

### 2-2. 声を選ぶ {#2-2-choose-a-voice}

「再生」ボタンをクリックすると各音声を試聴できるので、気に入ったものを選びます。声をカスタマイズするオプションもあります。

### 2-3. 指示を入力する {#2-3-input-instructions}

キャラクターへの「Instructions」を入力します。例：「あなたの名前はxxxです。xxxという会社のカスタマーサポート担当として、ユーザーの質問に答えます。」

![指示の入力欄](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/12.png)

### 2-4. 開始スクリプトを入力する（省略可） {#2-4-input-a-starting-script-optional}

会話の最初に毎回キャラクターに何かを話させたい場合は、「Starting script」を入力します。例：「こんにちは、xxxです。どのようなご用件でしょうか？」

> [!NOTE] 通話ごとの上書き
> ここで設定した指示と開始スクリプトは、すべてのセッションの既定値になります。通話ごとに上書きして、通話相手の名前やアカウントの詳細など、ユーザー固有のコンテキストを加えることもできます。詳しくは[通話ごとの上書き](/characters/concepts#per-call-overrides)をご覧ください。

### 2-5. ナレッジをアップロードする（省略可） {#2-5-upload-knowledge-optional}

キャラクターに知っておいてほしい長めのテキストファイルがある場合は、`.txt`ファイルをアップロードできます。たとえば、製品情報をまとめた`.txt`ファイルなどです。

### 2-6. キャラクターを作成する {#2-6-create-the-character}

「Create Character」をクリックします。

次のようなキャラクターのページが表示されるので、「Avatar ID」をコピーします。32桁の16進数からなるUUIDです（例：`8be4df61-93ca-11d2-aa0d-00e098032b8c`）。

![Avatar IDが表示されたキャラクターページ](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/13.png)

## 3. Reactアプリでカスタムキャラクターを使う {#3-use-the-custom-character-in-your-react-app}

まだの場合は、[前のクイックスタートのチュートリアル](/characters/quickstart)または[Reactアプリのテンプレート](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple)を確認し、READMEの手順に従ってアプリを実行してください。

アプリが動いたら、コードの2か所を更新します。

**1.** `my-avatar-app/app/page.tsx`で、`MY_AVATAR`の`id`を先ほど作成したアバターのIDに変更します。必要に応じて、`name`や`imageUrl`も変更できます。

::sample add-a-character-to-a-next-js-app--lib-my-avatar-ts

**2.** `my-avatar-app/app/api/avatar/connect/route.ts`で、アバターの種類を`"custom"`に変更します。

```ts TypeScript
const avatar = { type: "custom" as const, avatarId: avatarId };
```

アプリをもう一度実行すると、ページに独自のキャラクターが表示され、会話を始められます。

![アプリに表示されたカスタムキャラクター](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/14.png)

![カスタムキャラクターとのビデオ通話](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/15.png)

これで完了です。カスタムキャラクターにはさまざまな使い道があります。ぜひ独自のキャラクターを作ってみてください。ご不明な点は[Runwayサポート](https://help.runwayml.com/hc/en-us/requests/new)までお問い合わせください。

## 次のステップ {#next-steps}

- [キャラクターにナレッジを追加する](/characters/documents)：ドキュメントをアップロードして、特定分野の専門知識を持たせます。
