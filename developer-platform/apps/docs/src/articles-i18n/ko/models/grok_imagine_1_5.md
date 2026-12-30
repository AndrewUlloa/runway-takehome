---
outdated: true
title: Grok Imagine Video 1.5
summary: 소리가 있는 1~15초 동영상을 만듭니다.
type: model
makes: video
added: 2026-08-07
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `grok_imagine_1_5`
가격: 초당 $0.10부터
길이: 1~15초
제작사: xAI
```

::playground

## 하는 일 {#what-it-does}

- 프롬프트로 [텍스트에서 동영상 만들기](/guides/video).
- [이미지로 동영상 만들기](/guides/video). 이미지를 첫 프레임으로 씁니다.

프롬프트에서 이미지를 `[Image 1]`처럼 부르세요. 소리에는 이미지가 하나 이상 함께 있어야 하며, 이미지를 쓰면 최대 크기는 720p입니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 2,500자 |
| 프레임 | 이미지 1장, 첫 프레임으로 사용 |
| 참조 이미지 | 최대 7 |
| 참조 오디오 | 최대 3개 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |
| 오디오 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 해상도 | `480p`, `720p`, `1080p` |
| 비율 | `1:1`, `16:9`, `9:16`, `4:3`, `3:4`, `3:2`, `2:3` |

## 가격 {#price}

| | |
| --- | --- |
| 480p | 초당 10크레딧($0.10) |
| 720p | 초당 16크레딧($0.16) |
| 1080p | 초당 29크레딧($0.29) |
| 이미지 또는 소리마다 | 1크레딧 |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | xAI. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-video--grok_imagine_1_5

### 이미지에서 {#from-an-image}

::sample image-to-video--grok_imagine_1_5
