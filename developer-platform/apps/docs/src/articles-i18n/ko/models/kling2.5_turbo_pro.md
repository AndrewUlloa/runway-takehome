---
outdated: true
title: Kling 2.5 Turbo Pro
summary: 텍스트나 이미지로 5초 또는 10초 동영상을 만듭니다.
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
모델 ID: `kling2.5_turbo_pro`
가격: 초당 $0.12
길이: 5초 또는 10초
제작사: Kling
```

::playground

## 하는 일 {#what-it-does}

- 프롬프트로 [텍스트에서 동영상 만들기](/guides/video).
- [이미지로 동영상 만들기](/guides/video). 이미지를 첫 프레임이나 마지막 프레임으로 씁니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 2,500자 |
| 프레임 | 첫 프레임, 마지막 프레임 또는 둘 다 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 크기 | `1920:1080`, `1440:1440`, `1080:1920`, `1280:720`, `720:720`, `720:1280` |

## 가격 {#price}

| | |
| --- | --- |
| 모든 크기 | 초당 12크레딧($0.12) |
| 예시 | 5초 동영상에 60크레딧($0.60) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Kling. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-video--kling2.5_turbo_pro

### 이미지에서 {#from-an-image}

::sample image-to-video--kling2.5_turbo_pro
