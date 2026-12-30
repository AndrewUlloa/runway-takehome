---
outdated: true
title: Seed Audio 1.0
summary: 텍스트로 음성, 효과음, 장면 전체의 소리를 만듭니다.
type: model
makes: audio
added: 2026-06-30
updated: 2026-12-30
related:
  - /guides/audio: 요청을 보내고 소리 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `seed_audio`
가격: 초당 $0.0025
제작사: ByteDance
```

::playground

## 하는 일 {#what-it-does}

- 대본으로 [음성](/guides/audio) 만들기.
- 설명으로 [효과음](/guides/audio) 만들기.
- 직접 준비한 녹음의 목소리로 읽습니다. 먼저 [허락을 받으세요](/policies/usage-rules).

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 2,048자 |
| 참조 오디오 | 최대 3개 |
| 오디오 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 {#output}

| | |
| --- | --- |
| 파일 | WAV, MP3, `ogg_opus` |
| 샘플 레이트 | 8,000~48,000 Hz |

## 가격 {#price}

| | |
| --- | --- |
| 오디오 | 초당 0.25크레딧($0.0025) |
| 최소 요금 | 5크레딧 |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | ByteDance. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | ByteDance에는 [자체 규칙](/policies/usage-rules#rules-from-the-models-maker)이 있습니다. 여러분에게도 적용되는지 확인하세요. |

## 코드로 사용해 보기 {#try-it-in-code}

### 음성 {#speech}

::sample text-to-speech--seed_audio

### 효과음 {#sound-effects}

::sample sound-effect--seed_audio
