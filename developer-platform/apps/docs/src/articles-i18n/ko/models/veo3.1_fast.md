---
outdated: true
title: Veo 3.1 Fast
summary: 소리와 말이 있는 더 빠른 Veo 3.1입니다.
type: model
makes: video
added: 2025-10-15
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `veo3.1_fast`
가격: 초당 $0.10부터
길이: 4초, 6초 또는 8초
제작사: Google
```

::playground

## 하는 일 {#what-it-does}

- 프롬프트로 [텍스트에서 동영상 만들기](/guides/video).
- [이미지로 동영상 만들기](/guides/video). 이미지를 첫 프레임이나 마지막 프레임으로 씁니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 1,000자 |
| 프레임 | 첫 프레임, 마지막 프레임 또는 둘 다 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 크기 | `1280:720`, `720:1280`, `1080:1920`, `1920:1080` |

## 가격 {#price}

| | |
| --- | --- |
| 소리 있음 | 초당 15크레딧($0.15) |
| 소리 없음 | 초당 10크레딧($0.10) |
| 예시 | 소리가 있는 8초 동영상에 120크레딧($1.20) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Google. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | Google에는 [자체 규칙](/policies/usage-rules#rules-from-the-models-maker)이 있습니다. 여러분에게도 적용되는지 확인하세요. |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-video--veo3.1_fast

### 이미지에서 {#from-an-image}

::sample image-to-video--veo3.1_fast
