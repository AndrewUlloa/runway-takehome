---
outdated: true
title: Magnific Video Upscaler
summary: 동영상을 최대 4K까지 키우고 세부를 더합니다.
type: model
makes: upscale
added: 2026-06-11
updated: 2026-12-30
related:
  - /guides/upscale-hdr: 파일을 보내고 더 나은 파일 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `magnific_video_upscaler_creative`
가격: 프레임당 $0.007부터
제작사: Magnific
```

::playground

## 하는 일 {#what-it-does}

- [동영상 변환하기](/guides/upscale-hdr).

동영상은 30초까지입니다. `fpsBoost`를 쓰면 결과의 프레임이 늘어날 수 있고, 그만큼 비용이 더 듭니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 동영상 | 1개 |
| 동영상 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 해상도 | `720p`, `1k`, `2k`, `4k` |

## 가격 {#price}

| | |
| --- | --- |
| 720p 및 1K | 프레임당 $0.007 |
| 2K | 프레임당 $0.009 |
| 4K | 프레임당 $0.012 |
| 예시 | 초당 30프레임, 4K로 10초를 만들면 360크레딧($3.60) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Magnific. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

::sample video-upscale--magnific_video_upscaler_creative
