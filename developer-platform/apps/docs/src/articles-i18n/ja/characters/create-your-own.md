---
outdated: true
title: カスタムアバター
summary: 1枚の画像からキャラクターを作り、サンプルアプリで通話します。
type: guide
updated: 2026-12-30
related:
  - /characters/custom-voice: 専用の声を付ける
  - /characters/documents: 製品について教える
  - /characters/concepts#create-an-avatar: 同じことをコードで行う
---

## キャラクターを作成する {#create-the-character}

デベロッパーポータルで**Characters**を開き、**Create a Character**を選びます。次に、フォームに入力します。

1. **Picture。** 1人の顔が正面を向いた、明るく鮮明な写真かイラストを使います。横長の画像が最適です。
2. **Voice。** いくつか聞いて、1つ選びます。
3. **Instructions。** どんなキャラクターか、何を手伝うか、何をしてはいけないかを書きます。
4. **Starting script。** キャラクターから話し始めてほしい場合は、最初のひと言を書きます。
5. **Knowledge。** 知っておくべき事実を書いた`.txt`ファイルを追加します。これも任意です。

**Create Character**を選びます。キャラクターのページに**Avatar ID**が表示されるので、コピーします。

> [!WARNING] 実在の人物
> 他の人の顔や声を使う前に、許可を得てください。

### 参考にできる指示の例 {#instructions-you-can-start-from}

```text 指示
You are Ada, the help desk assistant for a bike shop.
Answer questions about orders, repairs and opening hours.
Keep each answer to two sentences, and ask one question at a time.
If you don't know something, say so and offer to pass it to a person.
```

## サンプルアプリで使う {#use-it-in-the-sample-app}

先に[Charactersクイックスタート](/characters/quickstart)のアプリを実行します。次に、2か所を変更します。

1. `app/page.tsx`で、サンプルのID、名前、画像を自分のアバターのものに置き換えます。
2. `app/api/avatar/connect/route.ts`で、アバターの`type`を`custom`にします。

2つをまとめると、次のようになります。

::sample add-a-character-to-a-next-js-app--lib-my-avatar-ts

アプリをもう一度実行します。ページにキャラクターが表示され、通話できるようになります。

## あとで変更する {#change-it-later}

デベロッパーポータルでキャラクターを開くか、[コードで更新](/api/avatars)します。変更は新しい通話に反映されます。1回の通話だけを変えるには、[セッションと一緒に変更内容を送信](/characters/concepts#change-it-for-one-call)します。
