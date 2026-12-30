---
outdated: true
title: Multilingual Speech to Speech
summary: 감정은 그대로 두고 목소리를 바꿉니다.
type: model
makes: audio
added: 2025-10-22
updated: 2026-12-30
related:
  - /guides/audio: 요청을 보내고 소리 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `eleven_multilingual_sts_v2`
가격: 3초마다 $0.01
제작사: ElevenLabs
```

::playground

## 하는 일 {#what-it-does}

- 녹음이나 동영상의 [목소리 바꾸기](/guides/audio).

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 녹음 | 오디오 파일 또는 동영상 1개 |
| 동영상 및 오디오 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 가격 {#price}

| | |
| --- | --- |
| 오디오 | 3초마다 1크레딧 |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | ElevenLabs. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | ElevenLabs에는 [자체 규칙](/policies/usage-rules#rules-from-the-models-maker)이 있습니다. 여러분에게도 적용되는지 확인하세요. |

## 코드로 사용해 보기 {#try-it-in-code}

### 녹음에서 {#from-a-recording}

::sample speech-to-speech

### 동영상에서 {#from-a-video}

::sample speech-to-speech-video
