---
outdated: true
title: 화상 회의
summary: Zoom, Google Meet, Microsoft Teams 통화에 캐릭터를 참여시키세요.
type: guide
updated: 2026-12-30
related:
  - /characters/create-your-own: 회의용 캐릭터 만들기
  - /guides/api-keys: 키 제한, 교체, 끄기
---

## 시작하기 전에 {#before-you-start}

[크레딧](/console/billing), [API 키](/console/keys), 회의 링크가 필요합니다. 나머지는 Runway의 샘플 앱 [Characters Meet](https://runway-characters-meet-production.up.railway.app/)이 처리합니다.

> [!WARNING] 전용 키를 쓰세요
> 앱은 키를 브라우저에 보관합니다. 별도의 키를 만들고 다 쓰면 끄세요.

## 캐릭터 보내기 {#send-a-character}

1. [Characters Meet](https://runway-characters-meet-production.up.railway.app/)을 열고 키를 붙여 넣으세요.
2. 회의 링크를 붙여 넣으세요.
3. 준비된 캐릭터를 고르세요. 내 캐릭터를 쓰려면 **Custom**을 선택하고 ID를 붙여 넣으세요.
4. **Send Character to Meeting**을 선택하세요.

캐릭터는 다른 참가자처럼 보통 5초 안에 들어옵니다. 회의를 듣고, 동영상과 표시된 이름을 보고, 소리 내어 대답합니다.

## 회의에 맞게 쓰기 {#write-for-a-meeting}

회의에는 여러 사람이 있으므로 캐릭터가 언제 조용히 있어야 하는지 알려 주세요.

```text 성격
You are Noor, a guest in a team meeting.
Say hello once, in one sentence, when you join.
After that, speak only when someone says your name or asks you a question.
Use people's names when you can see them. Keep answers under 30 seconds.
If two people talk at once, wait.
```

## 음소거하거나 내보내기 {#mute-or-leave}

앱의 버튼으로 캐릭터를 음소거하거나 세션을 끝내세요. 세션을 끝내면 캐릭터가 회의에서 나가고 요금도 멈춥니다.

캐릭터가 회의에 있고 사람들을 보고 들을 수 있다는 것을 모두에게 알리세요.

## 직접 만들기 {#build-your-own}

[샘플 앱의 코드](https://github.com/runwayml/runway-characters-meet)가 공개되어 있으니 여기서 시작할 수 있습니다.
