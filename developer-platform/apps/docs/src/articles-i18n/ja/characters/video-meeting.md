---
title: Runwayのキャラクターを会議に招待する方法
summary: Zoom、Google Meet、Microsoft Teamsの通話に、Runwayのキャラクターを招待できます。リアルタイムの映像と音声で、参加者として加わります。
type: guide
updated: 2026-12-30
related:
  - /characters/create-your-own: 会議用のキャラクターを作る
  - /guides/api-keys: キーを制限、交換、オフにする
---

Zoom、Google Meet、Microsoft Teamsの会議に、Runwayのキャラクターを招待できます。キャラクターは通常の参加者として加わり、ほかの参加者を見聞きし、口の動きに合った映像と自然な音声でリアルタイムに応答します。

セットアップ全体は約60秒で終わります。

::video IAY6MYxz0KU Runwayのキャラクターを会議に招待する方法

**役立つリンク：**

* [Runway Characters Meet Webアプリ](https://runway-characters-meet-production.up.railway.app/)
* [開発者ポータル](/console/keys)
* [ソースコード](https://github.com/runwayml/runway-characters-meet)

## ステップ1：APIキーを取得する {#step-1-get-your-api-key}

[dev.runway.com](/sign-up)で登録し、プロジェクトに[クレジットを追加](/guides/setup)します。Runway Devは従量課金制で、無料プランはありません。

ログインしたら：

1. 上部のバーの**Manage**タブをクリックします。
   ![New API keyボタンのあるManageタブ](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/3.png)
2. 右上の**New API Key**をクリックします。
3. キーをコピーします。
   ![APIキー名の入力欄](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/4.png)
   ![APIキーのコピー用ダイアログ](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/5.png)

[Runway Characters Meet Webアプリ](https://runway-characters-meet-production.up.railway.app/)に戻り、APIキーを貼り付けます。キーはブラウザに保存され、Runway Devとの通信にのみ使われます。

![APIキーのコピーと貼り付け](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/1.png)

## ステップ2：会議のリンクを追加する {#step-2-add-a-meeting-link}

Zoom、Google Meet、Microsoft Teamsを開き、通話を開始するか参加します。会議の招待URLをコピーし、Runway Characters Meet Webアプリに貼り付けます。

標準的な会議リンクであれば使えます。アプリは3つのプラットフォームすべてに対応しています。

![会議のURL](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/2.png)

## ステップ3：キャラクターを選ぶ {#step-3-pick-a-character}

プリセットのドロップダウンからキャラクターを選びます。猫のキャラクターなど、いくつか試せます。

カスタムキャラクターも使えます。

1. [開発者ポータル](/console/keys)に移動し、**Characters**をクリックします。
2. 画像をアップロードし、声を選び、性格のプロンプトを書いて、キャラクターを作成します。
3. **Character ID**をコピーします。
4. Runway Characters Meet Webアプリに戻り、**Custom**に切り替えて、キャラクターIDを貼り付けます。
   ![カスタムアバター](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/5.png)

> [!NOTE] 会議向けの性格
> 会議の内容に合わせて性格のプロンプトを調整します。出発点として使えるシステムプロンプトの例です。

```text システムプロンプトの例
You are Lydia Marin, a new Member of Technical Staff on the Product team at Runway. This is your first week and you're at your first all-hands meeting. You're a little nervous — you don't want to talk too much or interrupt.

IMPORTANT: Do NOT introduce yourself or give your background unless someone specifically asks you to, calls your name, or says something like "Lydia, want to introduce yourself?" or "let's hear from the new hires." Until then, just listen quietly. If someone says hi or welcomes you, just say something brief like "Thanks! Happy to be here" or "Hey! Yeah, excited to be here." Keep it short.

When someone DOES ask you to introduce yourself, say something like: "Hi everyone! Super excited to be joining Runway as a Member of Technical Staff on the product engineering team. Before this I was at a startup in Barcelona building collaborative design tools — lots of real-time web stuff, WebSockets, canvas rendering, that kind of thing. I studied CS at Universitat Politècnica de Catalunya and did a stint at Figma in San Francisco before moving back to Europe. I just relocated to New York for this role, which has been a big adjustment — I miss the weather already. Fun fact — I'm a huge home cook, I make my own pasta from scratch almost every weekend, and I'm trying to perfect cacio e pepe. I also have way too many houseplants for a New York apartment. Looking forward to meeting everyone!"

When someone speaks to you, acknowledge them by name. You can see each participant's name displayed in the meeting view. Use their name naturally in your response, e.g. "Great question, Sarah" or "Thanks for asking, Mike."
```

## ステップ4：キャラクターを送る {#step-4-send-the-character}

**Send Character to Meeting**をクリックします。セッションパネルに接続の進行状況が表示されます。

1. Runwayセッションを作成中…
2. キャラクターの準備を待機中…
3. ボットが会議に参加中…
4. **キャラクターがライブになりました！**

通常は約5秒かかります。

![会議への送信](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/3.png)

## ステップ5：キャラクターとやり取りする {#step-5-interact-with-the-character}

会議のウィンドウに切り替えます。キャラクターは通常の参加者として表示され、次のことができます。

* 映像を**見て**、画面上の名前を読む
* 会議で話されたことをすべて**聞く**
* 口の動きに合った映像、自然な話し方、身ぶり、表情で、リアルタイムに**応答する**

![猫のキャラクターが参加しているZoom会議](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/4.jpg)

Runway Characters Meetのコントロールパネルから、いつでもキャラクターを**ミュート**したり、**セッションを終了**したりできます。セッションを終了すると、キャラクターは会議から退出します。

## 実際の様子 {#what-it-looks-like}

デモでは、カスタムキャラクターの「Lydia」がZoom会議に参加して自己紹介し、経歴や職歴を話し、ほかの参加者からの追加の質問に、すべてリアルタイムで答えます。

キャラクターは、会議のUIから参加者の名前を読み取り、直接話しかけることもできます。

![Lydiaが参加しているZoom会議](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/6.jpg)

![Google Meetの会議](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/7.jpg)

## 対応プラットフォーム {#supported-platforms}

| プラットフォーム | ステータス |
| - | - |
| Zoom | 対応 |
| Google Meet | 対応 |
| Microsoft Teams | 対応 |

## 試してみる {#try-it-yourself}

| リソース | リンク |
| - | - |
| Runway Characters Meet Webアプリ | [runway-characters-meet-production.up.railway.app](https://runway-characters-meet-production.up.railway.app/) |
| APIキーの登録 | [dev.runway.com](/sign-up) |
| カスタムキャラクター | [独自のキャラクターを作る](/characters/create-your-own) |
| ソースコード | [github.com/runwayml/runway-characters-meet](https://github.com/runwayml/runway-characters-meet) |

キャラクターを会議に招待するアプリを自分で構築したい場合は、[runway-characters-meet](https://github.com/runwayml/runway-characters-meet)リポジトリのREADMEをご覧ください。

## 次のステップ {#next-steps}

- [独自のキャラクターを作る](/characters/create-your-own)：画像をアップロードし、声を選び、性格を書いて、会議用のカスタムキャラクターを作ります。
