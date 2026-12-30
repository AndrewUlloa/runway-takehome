---
title: Muse Video 2
summary: 생성된 오디오가 포함된 4~30초 720p 동영상입니다. 이미지 20장, 동영상 5개, 오디오 5개까지 참조할 수 있습니다.
type: model
makes: video
added: 2026-12-16
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `muse_video_2`
가격: 초당 $0.08
길이: 4~30초
제작사: Meta
```

::playground

## Muse Video 2 참조 {#muse-video-2-references}

Meta의 Muse Video 2(`muse_video_2`)는 [텍스트에서 동영상으로](/api/text-to-video)에서 생성된 오디오가 포함된 4~30초 720p 동영상을 만듭니다. `duration`은 정수이며 기본값은 10초입니다. `promptText`는 필수이며 최대 32,000자까지 입력할 수 있습니다. 오디오는 항상 포함됩니다.

`ratio`는 `1680:720`, `1280:720`(기본값), `960:720`, `720:720`, `720:960`, `720:1280` 중 하나로 설정하세요. 각각 21:9, 16:9, 4:3, 1:1, 3:4, 9:16에 해당합니다. `resolution` 매개변수는 없습니다.

다음 참조 필드는 같은 요청에서 함께 사용할 수 있습니다.

| 필드 | 객체 형식 | 한도 | `promptText`에서 언급하는 방법 |
| - | - | - | - |
| `references` | `{ "uri": "...", "tag": "hero" }`, `tag`는 선택 사항 | 이미지 최대 20장 | `@Image1`, `@Image2` 또는 `@hero` |
| `referenceVideos` | `{ "type": "video", "uri": "..." }` | 동영상 최대 5개, 각각 4초 이상, 합계 30초 이하 | `@Video1`, `@Video2` |
| `referenceAudio` | `{ "type": "audio", "uri": "..." }` | MP3 또는 WAV 클립 최대 5개 | `@Audio1`, `@Audio2` |

미디어 유형별로 배열 순서에 따라 1부터 번호를 매기세요. API는 참조 동영상의 크기를 조절하고 잘라 출력 비율에 맞춥니다. 이미지 크기와 파일 제한은 [참조 입력 요구 사항](/assets/inputs#muse-video-2-reference-inputs), 비용은 [요금](/guides/pricing#video-generation-pricing)을 참고하세요.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 32,000자 |
| 참조 이미지 | 최대 20 |
| 참조 동영상 | 최대 5 |
| 참조 오디오 | 최대 5개 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |
| 동영상 및 오디오 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 크기 | `1680:720`, `1280:720`, `960:720`, `720:720`, `720:960`, `720:1280` |

## 가격 {#price}

| | |
| --- | --- |
| 720p | 초당 8크레딧($0.08) |
| 참조 자료 | 추가 요금 없음 |
| 예시 | 10초 동영상에 80크레딧($0.80) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Meta. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

::sample text-to-video--muse_video_2
