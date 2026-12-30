---
outdated: true
title: HappyHorse 1.0
summary: 소리가 있는 3~15초 동영상을 만듭니다.
type: model
makes: video
added: 2026-05-29
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `happyhorse_1_0`
가격: 초당 $0.15부터
길이: 3~15초
제작사: Alibaba
```

::playground

## 하는 일 {#what-it-does}

- 프롬프트로 [텍스트에서 동영상 만들기](/guides/video).
- [이미지로 동영상 만들기](/guides/video). 이미지를 첫 프레임으로 씁니다.

이미지로 만들면 동영상이 이미지의 비율을 유지합니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 2,500자 |
| 프레임 | 이미지 1장, 첫 프레임으로 사용 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 해상도 | `720p`, `1080p` |
| 720p | `1280:720`, `720:1280`, `960:960`, `1108:832`, `832:1108` |
| 1080p | `1920:1080`, `1080:1920`, `1440:1440`, `1662:1248`, `1248:1662` |

## 가격 {#price}

| | |
| --- | --- |
| 720p | 초당 15크레딧($0.15) |
| 1080p | 초당 30크레딧($0.30) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Alibaba. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-video--happyhorse_1_0

### 이미지에서 {#from-an-image}

::sample image-to-video--happyhorse_1_0
