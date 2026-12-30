---
title: モデル別の利用ルール
summary: Runwayの利用ポリシーは、すべてのモデルに適用されます。モデルを作った会社が独自のルールを加えている場合もあります。
type: policy
updated: 2026-12-30
related:
  - /api-details/moderation: Runwayが確認し、ブロックするもの
  - /usage/attribution: アプリにRunwayの表示を入れる
  - /guides/choose-a-model: モデルを比較
---

## すべてのモデルに共通するルール {#rules-for-every-model}

- **キーの責任**：キーの責任はあなたにあります。ユーザーがそのキーで作ったものも含みます。
- **ユーザー向けの規約**：ユーザーにも規約が必要です。あなたとのエンドユーザー契約に同意してもらいます。
- **許可**：顔や声を使う相手からは、必ず許可を得てください。18歳未満の人の顔や声をキャラクターの作成に使ってはいけません。
- **競合するモデル**：作ったものを、競合するモデルの学習に使わないでください。
- **年齢**：ユーザーは13歳以上でなければなりません。18歳未満の場合は、親または保護者の許可が必要です。

全文は[利用ポリシー](https://runway.com/safety/usage-policy)と[利用規約](https://runway.com/terms-of-use)をお読みください。

## モデルを作った会社のルール {#rules-from-the-models-maker}

各社が自社のサービスについて定めているルールです。このうちどれがRunwayのAPIにも及ぶかは公開されていないため、公開前に確認してください。

| 会社 | 独自ルールの内容 |
| --- | --- |
| Google | 利用者は18歳以上でなければならず、子ども向けのアプリでは使えません。[規約を読む](https://ai.google.dev/gemini-api/terms) |
| OpenAI | モデルによっては、組織の確認が必要です。[確認について読む](https://help.openai.com/en/articles/10910291) |
| ByteDance | 実在の人物の顔には、本人の明確な同意が必要な場合があります。[ルールを読む](https://docs.byteplus.com/en/docs/ModelArk/BytePlus_Real_Person_Verification_H5_and_API_Usage_Rules) |
| ElevenLabs | 声のクローンとなりすまし。[ポリシーを読む](https://elevenlabs.io/use-policy) |

そのほかの会社については、ここに載せている追加ルールはありません。ルールがないという意味ではありません。

## アプリで同意を求める {#ask-for-consent-in-your-app}

顔や声がアップロードされるときは、それが本人のものか、許可を得ているかを確認してもらいます。写っている人によって答えが変わるため、毎回確認してください。同意があっても、ブロックが解除されることはありません。
