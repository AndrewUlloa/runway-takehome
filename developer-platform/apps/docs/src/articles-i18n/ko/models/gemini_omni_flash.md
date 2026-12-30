---
outdated: true
title: Gemini Omni Flash
summary: 3~10초 길이의 720p 동영상을 만들고 편집합니다.
type: model
makes: video
added: 2026-07-01
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `gemini_omni_flash`
가격: 초당 $0.10부터
길이: 3~10초
제작사: Google
```

::playground

## 하는 일 {#what-it-does}

- 프롬프트로 [텍스트에서 동영상 만들기](/guides/video).
- [이미지로 동영상 만들기](/guides/video). 이미지를 첫 프레임으로 씁니다.
- 동영상으로 동영상 만들기: 동영상을 바꾸거나 따라 합니다.

입력 동영상은 최대 10초입니다. 가로 또는 세로 방향은 그대로 유지됩니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 4,000자 |
| 프레임 | 이미지 1장, 첫 프레임으로 사용 |
| 참조 이미지 | 최대 5 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |
| 동영상 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 크기 | `1280:720`, `720:1280` |

## 가격 {#price}

| | |
| --- | --- |
| 텍스트에서 | 초당 10크레딧($0.10) |
| 이미지에서 | 초당 10크레딧, 이미지에 1크레딧 추가 |
| 동영상에서 | 보내는 동영상 1초마다 11크레딧, 참조 이미지마다 1크레딧 추가 |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Google. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | Google에는 [자체 규칙](/policies/usage-rules#rules-from-the-models-maker)이 있습니다. 여러분에게도 적용되는지 확인하세요. |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-video--gemini_omni_flash

### 이미지에서 {#from-an-image}

::sample image-to-video--gemini_omni_flash

### 동영상에서 {#from-a-video}

::sample video-to-video--gemini_omni_flash
