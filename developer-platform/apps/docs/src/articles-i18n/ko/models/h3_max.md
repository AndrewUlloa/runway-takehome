---
outdated: true
title: MiniMax H3 Max
summary: 소리가 있는 5~15초 동영상을 저렴하게 만듭니다.
type: model
makes: video
added: 2026-09-03
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `h3_max`
가격: 초당 $0.05부터
길이: 5~15초
제작사: MiniMax
```

::playground

## 하는 일 {#what-it-does}

- 프롬프트로 [텍스트에서 동영상 만들기](/guides/video).
- [이미지로 동영상 만들기](/guides/video). 이미지를 첫 프레임이나 마지막 프레임으로 씁니다.

동영상은 이미지의 비율을 유지합니다. 이미지는 각 변이 256픽셀 이상이어야 합니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 6,000자 |
| 프레임 | 첫 프레임, 마지막 프레임 또는 둘 다 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 해상도 | `480p`, `768p` |

## 가격 {#price}

| | |
| --- | --- |
| 480p | 초당 5크레딧($0.05) |
| 768p | 초당 8크레딧($0.08) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | MiniMax. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-video--h3_max

### 이미지에서 {#from-an-image}

::sample image-to-video--h3_max
