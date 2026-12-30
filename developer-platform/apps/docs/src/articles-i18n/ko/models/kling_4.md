---
outdated: true
title: Kling 4.0
summary: 텍스트, 이미지, 클립으로 3~30초 동영상을 만듭니다.
type: model
makes: video
added: 2026-10-23
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `kling_4`
가격: 초당 $0.157부터
길이: 3~30초
제작사: Kling
```

::playground

## 하는 일 {#what-it-does}

- 프롬프트로 [텍스트에서 동영상 만들기](/guides/video).
- [이미지로 동영상 만들기](/guides/video). 이미지를 첫 프레임이나 마지막 프레임으로 씁니다.
- 동영상으로 동영상 만들기: 동영상을 바꾸거나 따라 합니다.
- [프롬프트 하나에 여러 장면](/guides/video#write-several-shots-in-one-prompt).

소리는 항상 들어갑니다. API에는 4K 크기도 있지만 가격은 공개되지 않았습니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 26,000자 |
| 프레임 | 첫 프레임, 마지막 프레임 또는 둘 다 |
| 참조 이미지 | 최대 10 |
| 참조 동영상 | 최대 5개, 바꾸는 동영상 포함 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |
| 동영상 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 720p | `1280:720`, `720:1280`, `940:940`, `1460:624` |
| 1080p | `1920:1080`, `1080:1920`, `1440:1440`, `2200:940` |
| 4K | `3840:2160`, `2160:3840`, `2880:2880`, `4396:1884` |
| 자동으로 정해집니다 | `auto_720p`, `auto_1080p`, `auto_4k` |

## 가격 {#price}

| | |
| --- | --- |
| 720p | 초당 15.7크레딧($0.157) |
| 1080p | 초당 23.5크레딧($0.235) |
| 720p, 입력 동영상 사용 | 초당 9.4크레딧, 그리고 입력과 출력 중 더 긴 쪽의 1초마다 9.4크레딧 |
| 1080p, 입력 동영상 사용 | 초당 14.1크레딧, 그리고 입력과 출력 중 더 긴 쪽의 1초마다 14.1크레딧 |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Kling. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-video--kling_4

### 이미지에서 {#from-an-image}

::sample image-to-video--kling_4

### 동영상에서 {#from-a-video}

::sample video-to-video--kling_4

## 여러 장면 쓰기 {#write-several-shots}

장면마다 시간을 정하세요. 전환은 거의 맞지만 프레임까지 정확하지는 않습니다.

::sample multi-shot-prompt
