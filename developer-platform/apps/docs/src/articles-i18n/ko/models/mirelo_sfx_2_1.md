---
outdated: true
title: Mirelo SFX 2.1
summary: 텍스트로, 또는 동영상에 맞춰 효과음을 만듭니다.
type: model
makes: audio
added: 2026-12-15
updated: 2026-12-30
related:
  - /guides/audio: 요청을 보내고 소리 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `mirelo_sfx_2_1`
가격: 초당 $0.02
제작사: Mirelo
```

::playground

## 하는 일 {#what-it-does}

- 설명으로 [효과음](/guides/audio) 만들기.
- 보낸 동영상에 맞는 소리.
- `numVariants`로 한 번에 최대 4가지 버전을 만듭니다.

동영상으로 만들면 소리만 받습니다. 동영상은 10분까지이며, `duration`은 동영상보다 길 수 없습니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 2,000자 |
| 동영상 | 1개 |
| 동영상 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 {#output}

| | |
| --- | --- |
| 길이 | 0.1~600초 |
| 파일 | MP3, WAV |

## 가격 {#price}

| | |
| --- | --- |
| 소리 | 버전마다 초당 2크레딧 |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Mirelo. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

### 효과음 {#sound-effects}

::sample sound-effect--mirelo_sfx_2_1

### 동영상에 맞추기 {#match-a-video}

::sample video-to-audio--mirelo_sfx_2_1
