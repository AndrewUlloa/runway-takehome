---
title: PixVerse V7
summary: 480p, 720p, 1080p, 2k에서 최대 60초 동영상입니다. 네이티브 오디오를 켜고 끌 수 있고, 첫 프레임 애니메이션과 이미지 30장, 동영상 5개, 오디오 5개까지의 참조를 지원합니다.
type: model
makes: video
added: 2026-12-15
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `pixverse_v7`
가격: 초당 $0.036부터
길이: 3~60초
제작사: PixVerse
```

::playground

- [동영상에서 동영상으로](/api/video-to-video)

## PixVerse V7 참조 및 엔드포인트 {#pixverse-v7-references-and-endpoints}

PixVerse V7(`pixverse_v7`)은 [텍스트에서 동영상으로](/api/text-to-video), [이미지에서 동영상으로](/api/image-to-video), [동영상에서 동영상으로](/api/video-to-video)에서 3~60초 동영상(기본값 5초)을 `480p`, `720p`(기본값), `1080p`, `2k`의 `resolution`으로 생성합니다. 네이티브 오디오는 기본적으로 켜져 있으며(`audio: true`), 꺼도(`audio: false`) 요금은 같습니다. 선택 사항인 `seed`는 `0`부터 `2147483647`까지의 정수를 받습니다.

| 엔드포인트 | 모드 | `promptText` | `ratio` | 참조 자료 |
| - | - | - | - | - |
| `POST /v1/text_to_video` | 텍스트에서 동영상으로 또는 참조에서 동영상으로 | 필수(UTF-8 최대 2,048바이트) | `16:9`(기본값), `4:3`, `3:2`, `21:9`, `1:1`, `9:16`, `3:4`, `2:3`; 시각 자료 참조가 있을 때는 `auto`(기본값) | 이미지 최대 30장, 동영상 5개, 오디오 클립 5개 |
| `POST /v1/image_to_video` | 첫 프레임 이미지에서 동영상으로(`promptImage` URI 또는 `[{ uri, position: "first" }]`) | 선택 사항(UTF-8 최대 2,048바이트) | 지정할 수 없음(입력 프레임의 화면비를 따름) | 지원하지 않음 |
| `POST /v1/video_to_video` | 동영상에서 동영상으로 / 참조에서 동영상으로(`promptVideo`가 동영상 슬롯 5개 중 1개 사용) | 필수(UTF-8 최대 2,048바이트) | `auto`(기본값) 또는 위의 8가지 비율 중 하나 | `promptVideo`와 함께 `referenceVideos` 최대 4개, 이미지 30장, 오디오 클립 5개 |

이미지나 동영상 참조가 없는 텍스트에서 동영상으로에서는 `ratio: "auto"`가 거부됩니다. 이미지에서 동영상으로는 `references`, `referenceVideos`, `referenceAudio`와 함께 사용할 수 없습니다.

### 참조 제한 및 프롬프트에서 지정하기 {#reference-limits-and-prompt-addressing}

- **`references`**(이미지): 고유한 태그를 선택적으로 붙인 `{ uri, tag? }` 객체 최대 30개. `promptText`에서 `@Image1`, `@Image2` 또는 `@<tag>`로 지정하세요. 한 변이 2048px보다 큰 이미지는 2048×2048에 맞게 자동으로 크기가 조절됩니다.
- **`referenceVideos`**(MP4 또는 MOV): 텍스트에서 동영상으로에서는 클립 최대 5개, 동영상에서 동영상으로에서는 `promptVideo`가 슬롯 1개를 쓰므로 최대 4개. 각 클립은 3~30초(HTTPS URL은 최대 32MB, [임시 업로드](/assets/uploads)는 최대 47MB)여야 하며, 동영상 길이의 합은 30초를 넘을 수 없습니다. `@Video1`, `@Video2`와 같이 지정하세요.
- **`referenceAudio`**(MP3, M4A 또는 WAV): 클립 최대 5개, 각각 3~30초, 최대 15MB이며 오디오 길이의 합은 30초를 넘을 수 없습니다. 이미지나 동영상 참조가 하나 이상 필요합니다. `@Audio1`, `@Audio2`와 같이 지정하세요.

::sample reference-everything

해상도별 요금과 참조 동영상 청구는 [요금](/guides/pricing#video-generation-pricing)을 참고하세요.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 2,048바이트 |
| 프레임 | 이미지 1장, 첫 프레임으로 사용 |
| 참조 이미지 | 최대 30 |
| 참조 동영상 | 최대 5개, 바꾸는 동영상 포함 |
| 참조 오디오 | 최대 5개 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |
| 동영상 및 오디오 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 해상도 | `480p`, `720p`, `1080p`, `2k` |
| 비율 | `16:9`, `4:3`, `3:2`, `21:9`, `1:1`, `9:16`, `3:4`, `2:3` |
| 자동으로 정해집니다 | `auto` |

## 가격 {#price}

| | |
| --- | --- |
| 480p | 초당 3.552크레딧($0.03552) |
| 720p | 초당 7.104크레딧($0.07104) |
| 1080p | 초당 14.208크레딧($0.14208) |
| 2K | 초당 26.64크레딧($0.2664) |
| 입력 동영상 | 그 동영상 1초마다 같은 가격 |
| 예시 | 5초 720p 동영상에 36크레딧($0.36) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | PixVerse. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-video--pixverse_v7

### 이미지에서 {#from-an-image}

::sample image-to-video--pixverse_v7

### 동영상에서 {#from-a-video}

::sample video-to-video--pixverse_v7
