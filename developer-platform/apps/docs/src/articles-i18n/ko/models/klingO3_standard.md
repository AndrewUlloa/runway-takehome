---
outdated: true
title: Kling O3 Standard
summary: 참조 이미지를 따를 수 있는 720p 동영상입니다.
type: model
makes: video
added: 2026-10-13
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `klingO3_standard`
가격: 초당 $0.13
길이: 3~15초
제작사: Kling
```

::playground

## 하는 일 {#what-it-does}

- 프롬프트로 [텍스트에서 동영상 만들기](/guides/video).
- [이미지로 동영상 만들기](/guides/video). 이미지를 첫 프레임이나 마지막 프레임으로 씁니다.
- 동영상으로 동영상 만들기: 동영상을 바꾸거나 따라 합니다.

소리에는 추가 요금이 없습니다. 동영상을 바꿀 때는 보내는 동영상의 1초마다 요금을 냅니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 2,500자 |
| 프레임 | 첫 프레임, 마지막 프레임 또는 둘 다 |
| 참조 이미지 | 가능. 공개된 한도는 없습니다. |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |
| 동영상 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 크기 | `1280:720`, `720:1280`, `960:960` |

## 가격 {#price}

| | |
| --- | --- |
| 720p | 초당 13크레딧($0.13) |
| 예시 | 5초 동영상에 65크레딧($0.65) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Kling. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-video--klingO3_standard

### 이미지에서 {#from-an-image}

::sample image-to-video--klingO3_standard

### 동영상에서 {#from-a-video}

::sample video-to-video--klingO3_standard
