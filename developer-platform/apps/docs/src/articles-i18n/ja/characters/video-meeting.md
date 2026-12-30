---
outdated: true
title: ビデオ会議
summary: Zoom、Google Meet、Microsoft Teamsの通話にキャラクターを参加させます。
type: guide
updated: 2026-12-30
related:
  - /characters/create-your-own: 会議用のキャラクターを作る
  - /guides/api-keys: キーを制限、交換、オフにする
---

## 始める前に {#before-you-start}

[クレジット](/console/billing)、[APIキー](/console/keys)、会議のリンクが必要です。残りはRunwayのサンプルアプリ[Characters Meet](https://runway-characters-meet-production.up.railway.app/)が行います。

> [!WARNING] 専用のキーを使ってください
> アプリはキーをブラウザに保存します。別のキーを作成し、終わったらオフにしてください。

## キャラクターを参加させる {#send-a-character}

1. [Characters Meet](https://runway-characters-meet-production.up.railway.app/)を開き、キーを貼り付けます。
2. 会議のリンクを貼り付けます。
3. すぐに使えるキャラクターを選びます。自分のキャラクターを使う場合は、**Custom**を選んでIDを貼り付けます。
4. **Send Character to Meeting**を選びます。

キャラクターはほかの参加者と同じように、通常5秒ほどで参加します。会議の音声を聞き、映像と表示された名前を見て、声に出して答えます。

## 会議に合わせて書く {#write-for-a-meeting}

会議には何人も参加するので、キャラクターが黙っているべきときを伝えます。

```text 性格
You are Noor, a guest in a team meeting.
Say hello once, in one sentence, when you join.
After that, speak only when someone says your name or asks you a question.
Use people's names when you can see them. Keep answers under 30 seconds.
If two people talk at once, wait.
```

## ミュートまたは退出させる {#mute-or-leave}

アプリの操作ボタンで、キャラクターをミュートしたり、セッションを終了したりします。終了すると、キャラクターは会議から退出し、料金もかからなくなります。

キャラクターが参加していること、そして見たり聞いたりできることを、会議の全員に伝えてください。

## 自分で作る {#build-your-own}

[サンプルアプリのコード](https://github.com/runwayml/runway-characters-meet)は公開されているので、これを元に作れます。
