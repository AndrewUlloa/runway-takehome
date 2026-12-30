---
title: Seedance 2.5
summary: 480p, 720p, 1080p, 4K에서 최대 30초의 영화 같은 동영상입니다. 이미지, 동영상, 오디오 참조를 많이 사용할 수 있습니다.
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
모델 ID: `seedance2_5`
가격: 초당 $0.20부터
길이: 4~30초
제작사: ByteDance
```

::playground

- [가이드](https://help.runwayml.com/hc/en-us/articles/50488490233363-Creating-with-Seedance-2-0)

## Seedance 2.5 4K 출력 {#seedance-2-5-4k-output}

4K 출력은 [텍스트에서 동영상으로](/api/text-to-video), [이미지에서 동영상으로](/api/image-to-video) 또는 `reference` 모드의 [동영상에서 동영상으로](/api/video-to-video)에서 픽셀 `ratio`로 선택합니다. 별도의 `resolution` 매개변수가 아니라 `ratio`를 사용하세요. 생략하면 여전히 720p(`1280:720`)가 기본값입니다.

| 화면비 | 4K `ratio` |
| - | - |
| 21:9 | `3840:1646` |
| 16:9 | `3840:2160` |
| 4:3 | `3840:2880` |
| 1:1 | `3840:3840` |
| 3:4 | `2880:3840` |
| 9:16 | `2160:3840` |

예를 들어 다음 본문을 `POST /v1/text_to_video`로 보내세요.

::sample seedance-4k

길이는 그대로 4~30초 또는 `auto`입니다. 동영상에서 동영상으로의 `extend`와 `edit` 모드는 비율을 받지 않으며 4K로 렌더링하지 않습니다. 초안 미리보기는 480p로 유지되고, 초안을 향상하면 4K가 아니라 1080p가 됩니다. [요금](/guides/pricing#video-generation-pricing), [입력 요구 사항](/assets/inputs), [사용량 한도](/usage/tiers)를 참고하세요.

## Seedance 2.5 초안 모드 {#seedance-2-5-draft-mode}

Seedance 2.5(`seedance2_5`)는 더 빠른 480p 미리보기를 렌더링한 다음 1080p로 향상할 수 있습니다. 미리보기로 프롬프트를 확인하고, 남길 테이크에만 1080p 요금을 내세요. 두 요금은 [요금](/guides/pricing)을 참고하세요.

### 미리보기 렌더링 {#render-a-preview}

일반 [텍스트에서 동영상으로](/api/text-to-video), [이미지에서 동영상으로](/api/image-to-video), [동영상에서 동영상으로](/api/video-to-video) 요청에서 `draft`를 `true`로 설정하세요. 프롬프트, `ratio`, `duration`(`auto` 포함), 참조, `audio`, `seed`는 일반 생성과 똑같이 작동합니다.

미리보기는 항상 480p `.mp4`이며 480p 요금으로 청구됩니다. `draft: true`와 함께 `outputFormat: "mov"`를 사용하면 거부되고, 향상된 1080p 테이크도 `.mp4`입니다. 화면비는 여전히 `ratio`로 선택합니다. 720p, 1080p, 4K 비율도 받으며, 미리보기는 해당 화면비의 480p 프레임을 사용합니다(16:9 / 9:16은 `854:480` / `480:854`).

::sample seedance-draft

`status`가 `SUCCEEDED`가 될 때까지 반환된 작업을 폴링하세요. 이 작업 ID를 전달해 향상합니다.

### 미리보기를 1080p로 향상하기 {#enhance-a-preview-to-1080p}

향상은 미리보기가 이미지에서 동영상으로나 동영상에서 동영상으로로 만들어졌더라도 항상 [텍스트에서 동영상으로](/api/text-to-video) 요청입니다. `model`과 `draftTaskId`만 보내세요. 1080p 동영상은 미리보기의 프롬프트, 참조, 길이, 시드, 오디오 설정을 재사용하며, 미리보기가 `duration: "auto"`를 사용했다면 측정된 길이를 사용합니다. `promptText`, `ratio`, `duration`, `seed`, `audio`, 참조, `draft`를 함께 포함한 향상 요청은 거부됩니다.

::sample seedance-finish-draft

미리보기 작업은 같은 계정에 속하고, 성공했으며, `draft: true`로 만들어졌어야 합니다. 미리보기는 생성 후 7일 이내에 향상할 수 있습니다. 결과는 미리보기 화면비의 1080p이며, 해당 출력 길이와 입력 동영상에 1080p 요금이 청구됩니다. 미리보기 요금은 그대로입니다.

## Seedance 2.5 동영상에서 동영상으로 모드 {#seedance-2-5-video-to-video-modes}

[동영상에서 동영상으로](/api/video-to-video)에서 `mode`는 Seedance 2.5가 `promptVideo`를 사용하는 방식을 정합니다.

| `mode` | 하는 일 | 요구 사항 |
| - | - | - |
| `reference`(기본값) | 입력 동영상을 바탕으로 새 동영상을 생성합니다 | `duration`과 `ratio`를 받습니다 |
| `extend` | 입력 동영상을 이어 갑니다 | `promptText`가 필수이며 `ratio`는 받지 않습니다 |
| `edit` | 입력 동영상을 그 자리에서 변경합니다 | `promptText`와 `duration: "auto"`가 필수이며 `ratio`는 받지 않습니다 |

`extend`와 `edit`는 입력 동영상의 화면비를 유지합니다. 입력 동영상이 720p보다 크면 1080p로, 그렇지 않으면 720p로 렌더링합니다.

::sample seedance-edit

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 15,000자. 생략할 수 있습니다. |
| 프레임 | 첫 프레임, 마지막 프레임 또는 둘 다 |
| 참조 이미지 | 최대 30 |
| 참조 동영상 | 최대 10개, 바꾸는 동영상 포함 |
| 참조 오디오 | 최대 10개 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |
| 동영상 및 오디오 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 480p | `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854` |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| 4K | `4398:1886`, `3840:2160`, `3326:2494`, `2880:2880`, `2494:3326`, `2160:3840`, `3840:1646`, `3840:2880`, `3840:3840`, `2880:3840` |

## 가격 {#price}

| | |
| --- | --- |
| 480p | 초당 20크레딧($0.20) |
| 720p | 초당 30크레딧($0.30) |
| 1080p | 초당 68크레딧($0.68) |
| 4K | 초당 110크레딧($1.10) |
| 입력 동영상 | 크기에 따라 그 동영상 1초마다 10, 15, 34 또는 57크레딧 추가 |
| 최소 요금 | 80크레딧($0.80) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | ByteDance. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | ByteDance에는 [자체 규칙](/policies/usage-rules#rules-from-the-models-maker)이 있습니다. 여러분에게도 적용되는지 확인하세요. |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-video--seedance2_5

### 이미지에서 {#from-an-image}

::sample image-to-video--seedance2_5

### 동영상에서 {#from-a-video}

::sample video-to-video--seedance2_5
