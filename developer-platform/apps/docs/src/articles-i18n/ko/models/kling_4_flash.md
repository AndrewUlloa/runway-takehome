---
outdated: true
title: Kling 4.0 Flash
summary: 더 빠른 Kling 4.0입니다. 720p, 3~20초 동영상을 만듭니다.
type: model
makes: video
added: 2026-11-05
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `kling_4_flash`
가격: 초당 $0.094부터
길이: 3~20초
제작사: Kling
```

::playground

## 하는 일 {#what-it-does}

- 프롬프트로 [텍스트에서 동영상 만들기](/guides/video).
- [이미지로 동영상 만들기](/guides/video). 이미지를 첫 프레임으로 씁니다.
- 동영상으로 동영상 만들기: 동영상을 바꾸거나 따라 합니다.

소리는 항상 들어갑니다. 입력 동영상은 모두 합쳐 최대 20초까지만 계산합니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 26,000자 |
| 프레임 | 이미지 1장, 첫 프레임으로 사용 |
| 참조 이미지 | 최대 10 |
| 참조 동영상 | 최대 5 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |
| 동영상 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 텍스트에서 | `1280:720`, `720:1280`, `960:960`, `1464:628`, `auto_720p`, `940:940`, `1460:624` |
| 이미지에서 | `auto_720p` |
| 동영상에서 | `1280:720`, `720:1280`, `960:960`, `1464:628`, `auto_720p`, `940:940`, `1460:624` |

## 가격 {#price}

| | |
| --- | --- |
| 720p | 초당 9.4크레딧($0.094). 최소 29크레딧을 냅니다. |
| 입력 동영상 사용 | 초당 6.3크레딧, 그리고 입력과 출력 중 더 긴 쪽의 1초마다 6.3크레딧 |
| 예시 | 5초 동영상에 47크레딧($0.47) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Kling. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-video--kling_4_flash

### 이미지에서 {#from-an-image}

::sample image-to-video--kling_4_flash

### 동영상에서 {#from-a-video}

::sample video-to-video--kling_4_flash
