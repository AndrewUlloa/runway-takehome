---
outdated: true
title: Grok Imagine Video 1.5 Lite
summary: 1~15초 동영상을 빠르고 저렴하게 만듭니다.
type: model
makes: video
added: 2026-10-01
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `grok_imagine_1_5_lite`
가격: 초당 $0.02부터
길이: 1~15초
제작사: xAI
```

::playground

## 하는 일 {#what-it-does}

- 프롬프트로 [텍스트에서 동영상 만들기](/guides/video).
- [이미지로 동영상 만들기](/guides/video). 이미지를 첫 프레임으로 씁니다.

1080p는 720p로 만든 다음 확대합니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 2,500자 |
| 프레임 | 이미지 1장, 첫 프레임으로 사용 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 480p | `848:480`, `480:848`, `480:480`, `640:480`, `480:640`, `720:480`, `480:720` |
| 720p | `1280:720`, `720:1280`, `720:720`, `960:720`, `720:960`, `1088:720`, `720:1088` |
| 1080p | `1904:1072`, `1072:1904`, `1424:1424`, `1648:1232`, `1232:1648`, `1744:1152`, `1152:1744` |
| 자동으로 정해집니다 | `auto_480p`, `auto_720p`, `auto_1080p` |

## 가격 {#price}

| | |
| --- | --- |
| 480p | 초당 2크레딧($0.02) |
| 720p | 초당 3크레딧($0.03) |
| 1080p | 초당 14크레딧($0.14) |
| 첫 프레임 | 1크레딧 |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | xAI. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-video--grok_imagine_1_5_lite

### 이미지에서 {#from-an-image}

::sample image-to-video--grok_imagine_1_5_lite
