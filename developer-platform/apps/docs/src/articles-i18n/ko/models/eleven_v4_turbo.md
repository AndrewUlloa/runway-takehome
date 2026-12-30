---
outdated: true
title: Eleven v4 Turbo
summary: 표현력 있는 음성이 더 빨리 시작됩니다.
type: model
makes: audio
added: 2026-11-10
updated: 2026-12-30
related:
  - /guides/audio: 요청을 보내고 소리 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `eleven_v4_turbo`
가격: 1,000자마다 $0.03
제작사: ElevenLabs
```

::playground

## 하는 일 {#what-it-does}

- 대본으로 [음성](/guides/audio) 만들기.
- 대본에 넣는 `[laughs]`, `[whispers]` 같은 태그.

대본은 2,500자까지 쓸 수 있습니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 대본 | 최대 2,500자 |

## 가격 {#price}

| | |
| --- | --- |
| 음성 | 1,000자마다 3크레딧 |
| 최소 요금 | 1크레딧 |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | ElevenLabs. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 추가 약관 | ElevenLabs에는 [자체 규칙](/policies/usage-rules#rules-from-the-models-maker)이 있습니다. 여러분에게도 적용되는지 확인하세요. |

## 코드로 사용해 보기 {#try-it-in-code}

::sample text-to-speech--eleven_v4_turbo
