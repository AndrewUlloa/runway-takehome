---
outdated: true
title: 맞춤 아바타
summary: 사진 한 장으로 캐릭터를 만들고 샘플 앱에서 통화하세요.
type: guide
updated: 2026-12-30
related:
  - /characters/custom-voice: 고유한 목소리 주기
  - /characters/documents: 제품에 대해 가르치기
  - /characters/concepts#create-an-avatar: 코드로 똑같이 하기
---

## 캐릭터 만들기 {#create-the-character}

개발자 포털에서 **Characters**를 열고 **Create a Character**를 선택하세요. 그런 다음 양식을 채우세요.

1. **Picture.** 얼굴 하나가 정면을 보는 밝고 선명한 사진이나 그림을 쓰세요. 가로로 넓은 사진이 가장 좋습니다.
2. **Voice.** 몇 가지를 들어 보고 하나를 고르세요.
3. **Instructions.** 캐릭터가 누구인지, 무엇을 돕는지, 무엇을 하면 안 되는지 적으세요.
4. **Starting script.** 캐릭터가 먼저 말하게 하려면 첫마디를 쓰세요.
5. **Knowledge.** 알아야 할 사실이 담긴 `.txt` 파일을 추가하세요. 이것도 선택 사항입니다.

**Create Character**를 선택하세요. 캐릭터 페이지에 **Avatar ID**가 표시됩니다. 복사하세요.

> [!WARNING] 실제 인물
> 다른 사람의 얼굴이나 목소리를 쓰기 전에 허락을 받으세요.

### 바탕으로 쓸 수 있는 지침 {#instructions-you-can-start-from}

```text 지침
You are Ada, the help desk assistant for a bike shop.
Answer questions about orders, repairs and opening hours.
Keep each answer to two sentences, and ask one question at a time.
If you don't know something, say so and offer to pass it to a person.
```

## 샘플 앱에서 사용하기 {#use-it-in-the-sample-app}

먼저 [Characters 빠른 시작](/characters/quickstart)의 앱을 실행하세요. 그런 다음 두 가지를 바꾸세요.

1. `app/page.tsx`에서 샘플의 ID, 이름, 사진 자리에 내 아바타의 것을 넣으세요.
2. `app/api/avatar/connect/route.ts`에서 아바타의 `type`을 `custom`으로 설정하세요.

둘을 합치면 다음과 같습니다.

::sample add-a-character-to-a-next-js-app--lib-my-avatar-ts

앱을 다시 실행하세요. 페이지에 캐릭터가 나타나고 통화할 준비가 됩니다.

## 나중에 바꾸기 {#change-it-later}

개발자 포털에서 캐릭터를 열거나 [코드로 업데이트](/api/avatars)하세요. 새 통화부터 바뀐 내용이 적용됩니다. 통화 한 번만 바꾸려면 [세션과 함께 변경 내용을 보내세요](/characters/concepts#change-it-for-one-call).
