---
outdated: true
title: ElevenLabs Sound Effects
summary: 텍스트로 최대 30초 길이의 효과음을 만듭니다.
type: model
makes: audio
added: 2025-10-09
updated: 2026-12-30
related:
  - /guides/audio: 요청을 보내고 소리 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `eleven_text_to_sound_v2`
가격: 초당 $0.01부터
제작사: ElevenLabs
```

::playground

## 하는 일 {#what-it-does}

- 설명으로 [효과음](/guides/audio) 만들기.
- `loop`를 `true`로 설정해 끊김 없이 반복되는 소리를 만듭니다.

`duration`이 없으면 Runway가 30크레딧을 잡아 두고 쓰지 않은 만큼 돌려줍니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 3,000자 |

## 출력 {#output}

| | |
| --- | --- |
| 길이 | 0.5~30초 |

## 가격 {#price}

| | |
| --- | --- |
| 소리 | 초당 1크레딧($0.01) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | ElevenLabs. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 추가 약관 | ElevenLabs에는 [자체 규칙](/policies/usage-rules#rules-from-the-models-maker)이 있습니다. 여러분에게도 적용되는지 확인하세요. |

## 코드로 사용해 보기 {#try-it-in-code}

::sample sound-effect--eleven_text_to_sound_v2
