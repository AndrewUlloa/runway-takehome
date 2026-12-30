---
outdated: true
title: Eleven Music v2.5
summary: 최대 10분 길이의 노래와 연주곡을 만듭니다.
type: model
makes: audio
added: 2026-10-26
updated: 2026-12-30
related:
  - /guides/audio: 요청을 보내고 소리 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `eleven_music_v2_5`
가격: 10분에 $1.96
제작사: ElevenLabs
```

::playground

## 하는 일 {#what-it-does}

- 설명으로 [음악](/guides/audio) 만들기.
- 최대 30개 파트로 된 구성. 파트마다 텍스트와 스타일을 따로 정할 수 있습니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 4,100자. 생략할 수 있습니다. |

## 출력 {#output}

| | |
| --- | --- |
| 길이 | 3~600초 |

## 가격 {#price}

| | |
| --- | --- |
| 음악 | 10분에 196크레딧 |
| 예시 | 30초 트랙에 10크레딧($0.10) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | ElevenLabs. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 추가 약관 | ElevenLabs에는 [자체 규칙](/policies/usage-rules#rules-from-the-models-maker)이 있습니다. 여러분에게도 적용되는지 확인하세요. |

## 코드로 사용해 보기 {#try-it-in-code}

::sample text-to-music--eleven_music_v2_5
