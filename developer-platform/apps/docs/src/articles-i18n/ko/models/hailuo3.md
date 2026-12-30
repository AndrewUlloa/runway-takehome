---
outdated: true
title: MiniMax H3
summary: 이미지, 클립, 소리를 따르는 동영상을 만듭니다.
type: model
makes: video
added: 2026-08-05
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `hailuo3`
가격: 초당 $0.10부터
길이: 5~15초
제작사: MiniMax
```

::playground

## 하는 일 {#what-it-does}

- 프롬프트로 [텍스트에서 동영상 만들기](/guides/video).
- [이미지로 동영상 만들기](/guides/video). 이미지를 첫 프레임이나 마지막 프레임으로 씁니다.
- 동영상으로 동영상 만들기: 동영상을 바꾸거나 따라 합니다.

첫 프레임이나 마지막 프레임은 다른 참조 이미지와 함께 쓸 수 없습니다. 참조 오디오에는 참조 이미지가 필요합니다.

`ratio`는 이미지나 동영상을 보낼 때만 `adaptive`로 설정할 수 있습니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 6,000자 |
| 프레임 | 첫 프레임, 마지막 프레임 또는 둘 다 |
| 참조 이미지 | 최대 9 |
| 참조 동영상 | 최대 3개, 바꾸는 동영상 포함 |
| 참조 오디오 | 최대 3개 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |
| 동영상 및 오디오 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 해상도 | `768p`, `2k` |
| 비율 | `21:9`, `16:9`, `4:3`, `1:1`, `3:4`, `9:16` |
| 자동으로 정해집니다 | `adaptive` |

## 가격 {#price}

| | |
| --- | --- |
| 768p | 초당 10크레딧($0.10) |
| 2K | 초당 15크레딧($0.15) |
| 이미지마다 | 2크레딧 |
| 입력 동영상 | 그 동영상 1초마다 같은 가격, 최대 15초 |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | MiniMax. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-video--hailuo3

### 이미지에서 {#from-an-image}

::sample image-to-video--hailuo3

### 동영상에서 {#from-a-video}

::sample video-to-video--hailuo3
