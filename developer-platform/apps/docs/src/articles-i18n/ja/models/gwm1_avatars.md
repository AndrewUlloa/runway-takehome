---
outdated: true
title: Characters
summary: リアルタイムでも動画でも話せるキャラクターです。
type: model
makes: realtime
added: 2026-08-06
updated: 2026-12-30
related:
  - /characters/quickstart: 数分でキャラクターと話せるようにする
  - /guides/pricing#characters: セッションの料金
---

```facts
モデルID: `gwm1_avatars`
料金: 開始時に$0.02、その後は6秒ごとに$0.02
開発元: Runway
```

::playground

## できること {#what-it-does}

- サイトを訪れた人との[リアルタイムの会話](/characters)。
- キャラクターが台本を読む動画や、録音に合わせて動く動画。

リアルタイムのセッションは10秒～30分です。相手はキャラクターを見て声を聞くことができ、キャラクターが答えます。

## 入力の上限 {#input-limits}

| | |
| --- | --- |
| 台本 | 最大5,000文字 |
| リアルタイムのセッション | 10秒～30分 |
| 性格 | 最大10,000文字 |
| ツール | 最大20 |

## 料金 {#price}

| | |
| --- | --- |
| リアルタイムのセッション | 開始時に2クレジット、その後は6秒ごとに2クレジット |
| 動画 | 3秒ごとに1クレジット、最低2クレジット |
| 文字の台本 | 50文字ごとに1クレジットを追加 |

## 利用ルール {#usage-rules}

| | |
| --- | --- |
| 提供元 | Runway。[利用ポリシー](/policies/usage-rules)が適用されます。 |
| 実在の人物 | 人の顔や声をアップロードする前に、許可を得てください。 |
| 追加の規約 | 公開されている追加ルールはありません |

## コードで試す {#try-it-in-code}

### 動画を作る {#make-a-video}

::sample avatar-video

### リアルタイムのセッションを始める {#start-a-live-session}

::sample create-realtime-session
