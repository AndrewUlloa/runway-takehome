---
outdated: true
title: 입력
summary: 보낼 수 있는 이미지, 동영상, 소리의 형식, 크기, 비율.
type: reference
updated: 2026-12-30
related:
  - /assets/uploads: 이 한도를 넘는 파일 보내기
  - /errors/troubleshooting: 거부된 파일 고치기
  - /guides/choose-a-model: 모델별로 받는 입력 찾기
---

## 크기 한도 {#size-limits}

| 종류 | HTTPS 링크 | 데이터 URI | 업로드 |
| --- | --- | --- | --- |
| 이미지 | 16 MB | 5 MB | 200 MB |
| 동영상 | 32 MB | 5 MB | 200 MB |
| 오디오 | 32 MB | 5 MB | 200 MB |

데이터 URI는 원래 파일보다 약 3분의 1 더 큽니다. 5 MB 이하로 유지하려면 3.3 MB 이하의 파일을 쓰세요. 모델에 따라 한도가 더 낮을 수 있습니다.

## 링크 규칙 {#rules-for-links}

- IP 주소가 아니라 `https://`와 도메인 이름을 사용하세요.
- 주소는 2,048자 이하로 유지하세요.
- `HEAD` 요청에 응답하고 올바른 `Content-Type`과 `Content-Length`를 보내세요. Runway는 `application/octet-stream`을 받지 않습니다.
- 리디렉션하지 마세요. Runway는 따라가지 않습니다.
- 봇을 차단한다면 `RunwayML API/`로 시작하는 사용자 에이전트를 허용하세요.

## 데이터 URI 규칙 {#rules-for-data-uris}

파일 형식을 먼저 쓰고 base64 텍스트를 이어 쓰세요: `data:image/jpeg;base64,`. 필드에 다른 설명이 없으면 링크가 작동하는 곳 어디에나 쓸 수 있습니다.

## 무엇을 쓸까 {#which-one-to-use}

링크가 가장 빠릅니다. 파일이 도착하기 전에 Runway가 시작할 수 있기 때문입니다. 데이터 URI는 작은 파일에서 한 단계를 줄여 주지만 요청 자체는 느려집니다. 그 밖의 경우에는 [업로드](/assets/uploads)를 쓰면 됩니다.

## 이미지 {#images}

| 형식 | Content-Type |
| --- | --- |
| JPEG | `image/jpeg` 또는 `image/jpg` |
| PNG | `image/png` |
| WebP | `image/webp` |

GIF는 작동하지 않습니다. 참조 이미지는 640×640픽셀에서 4K 사이로 유지하세요. 어느 변도 8,000픽셀을 넘을 수 없습니다.

## 동영상 {#videos}

| 파일 | Content-Type | 코덱 |
| --- | --- | --- |
| `.mp4` | `video/mp4` | H.264, H.265, AV1 |
| `.mov` | `video/quicktime` | H.264, H.265, ProRes |
| `.mkv` | `video/x-matroska` | H.264, H.265, VP8, VP9, AV1 |
| `.webm` | `video/webm` | VP8, VP9, AV1 |
| `.3gp` | `video/3gpp` | H.264 |
| `.ogv` | `video/ogg` | Theora |

AVI, FLV, MPEG-2, `.mov`에 담긴 MJPEG 같은 오래된 형식도 작동하지만 같은 크기에서 화질이 떨어집니다. Runway는 파일 이름이 아니라 헤더에서 형식을 읽습니다.

## 오디오 {#audio}

| 파일 | Content-Type | 코덱 |
| --- | --- | --- |
| `.mp3` | `audio/mpeg` 또는 `audio/mp3` | MP3 |
| `.wav` | `audio/wav`, `audio/wave`, `audio/x-wav` | PCM |
| `.flac` | `audio/flac` 또는 `audio/x-flac` | FLAC |
| `.m4a` | `audio/mp4` 또는 `audio/x-m4a` | AAC, ALAC |
| `.aac` | `audio/aac` 또는 `audio/x-aac` | AAC |

## 비율 {#shape}

이미지나 동영상이 요청한 `ratio`와 맞지 않으면 API가 가운데를 기준으로 자릅니다. 모델마다 허용하는 비율의 범위도 있습니다. 숫자는 너비를 높이로 나눈 값입니다.

| 모델 | 가장 좁은 비율 | 가장 넓은 비율 |
| --- | --- | --- |
| Gen-4.5 | 0.5 | 2 |
| Gen-4 Turbo와 Act-Two | 0.5 | 2.358 |
| Seedance와 Kling | 0.4 | 2.5 |
| MiniMax H3와 H3 Max | 0.2 | 4 |
| Veo 3.1과 Gemini Omni Flash | 0.5 | 2 |
| HappyHorse 1.0 | 0.55 | 1.8 |
| Nano Banana와 MiniMax H3 Image | 0.25 | 4 |
| Ideogram 4.5 | 0.167 | 6 |

Seedance는 범위를 벗어난 이미지를 거부하지 않고 대신 검은 여백을 추가합니다.

## 3D용 사진 {#3d-pictures}

물체 하나를 찍은 사진을 보내세요. Trellis 2는 각 변이 4,096픽셀 이하인 사진 한 장만 받습니다. Tripo와 Hunyuan은 [다른 각도 추가하기](/guides/3d#add-more-views)를 확인하세요.
