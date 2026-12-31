---
title: Model Router로 생성하기
summary: 구성 ID로 Runway Model Router 엔드포인트를 호출하여 동영상, 이미지, 오디오 생성을 적합한 모델로 라우팅하세요. 응답 메타데이터를 읽고, HTTP 드라이런으로 라우팅을 검증하고, 적합한 모델 없음 오류를 처리하세요.
type: guide
updated: 2026-12-30
related:
  - /model-routers/configuration: 라우터가 고를 수 있는 모델 바꾸기
  - /guides/task-lifecycle: 결과 기다리기
  - /errors/troubleshooting: 실패한 요청 해결하기
---

[구성을 만들었으면](/model-routers/configuration) `configId` 필드의 구성 ID와 모델에 독립적인 `input` 페이로드로 모달리티에 맞는 생성 엔드포인트를 호출하여 생성을 라우팅합니다.

| 모달리티 | 엔드포인트 |
| - | - |
| 동영상 | `POST /v1/generate/video` |
| 이미지 | `POST /v1/generate/image` |
| 오디오 | `POST /v1/generate/audio` |

라우터는 해당 모달리티의 대상 모델로 걸러 낸 다음, 최적화 선호도에 따라 하나를 선택하고 출력을 생성하여, 선택한 모델에 대한 메타데이터와 함께 결과를 반환합니다.

## 동영상 생성하기 {#generate-video}

`configId` 필드에 구성 ID를 전달하고 생성 옵션을 `input`에 넣으세요. `model`은 지정하지 않습니다. 라우터가 선택해 줍니다.

::sample router-video

**cURL**

아직 코드를 작성할 준비가 되지 않았다면 cURL로 API를 테스트할 수 있습니다.

```sh cURL
# Replace the config ID and example URL below with your own
curl -X POST https://api.dev.runwayml.com/v1/generate/video \
  -d '{
    "configId": "preview-fast",
    "input": {
      "referenceImages": [
        {
          "uri": "https://upload.wikimedia.org/wikipedia/commons/8/85/Tour_Eiffel_Wikimedia_Commons_(cropped).jpg",
          "role": "first"
        }
      ],
      "promptText": "A timelapse on a sunny day with clouds flying by",
      "aspectRatio": "16:9",
      "duration": 5
    }
  }' \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

## 이미지 생성하기 {#generate-image}

동영상과 같은 방식으로 `configId`와 `input` 객체를 사용합니다. 이미지 `input` 필드에는 `promptText`, 선택 사항인 `referenceImages`, `aspectRatio`, `resolution`, `outputCount`가 있습니다. 전체 스키마는 [API 레퍼런스](/api/routed-image)를 참고하세요.

::sample router-image

## 오디오 생성하기 {#generate-audio}

오디오는 `POST /v1/generate/audio`를 사용합니다. `input.type`을 `speech`(`promptText`를 대본으로 낭독), `audio`(`promptText`를 원하는 소리의 설명으로 처리) 또는 `music`(`promptText`를 노래나 연주곡의 설명으로 처리)으로 설정하세요. 선택 필드는 유형에 따라 다릅니다. `voice`는 말하는 목소리를 선택하고, `referenceAudios`와 `loop`는 `audio`에만 적용되며, `duration`은 `audio`에서 0.5~30초, `music`에서 3~600의 정수 초를 받습니다. [API 레퍼런스](/api/routed-audio)를 참고하세요.

::sample router-audio

## 응답 이해하기 {#understand-the-response}

모든 성공 응답에는 라우팅 결정을 설명하는 메타데이터가 포함되어 있어, 동작을 디버깅하고 모델이 선택된 이유를 이해할 수 있습니다.

* 실제로 사용된 **모델**.
* 적용된 **구성 ID**.
* 적용 중인 **최적화 선호도**.
* 생성의 **실제 비용**(크레딧).

라우터가 선택한 모델에 대해 해당 모델의 표준 요율로 청구됩니다. 모델별 요율은 [요금](/guides/pricing)을 참고하세요.

## 드라이런으로 검증하기 {#validate-with-a-dry-run}

현재 API나 개발자 포털에서 Model Router 요청을 드라이런할 수 있으며, SDK 지원도 곧 제공될 예정입니다. 드라이런 요청을 사용하면 생성하거나 크레딧을 청구하지 않고 라우팅 결정을 테스트할 수 있습니다. 이렇게 하려면 `dryRun: true`로 생성 엔드포인트를 호출하세요(curl 또는 일반 HTTP 클라이언트).

::sample router-dry-run

드라이런은 실제 생성과 같은 형태의 메타데이터, 즉 사용될 모델, 적용된 구성 ID와 선호도, 현재 요금에 따른 **예상** 비용을 반환합니다. 하지만 에셋을 생성, 저장 또는 반환하지 않으며 생성으로 청구되지 않습니다. 요청과 구성을 함께 적용했을 때 [적합한 모델 없음 오류](#no-eligible-model)가 발생한다면 드라이런도 같은 오류를 반환하므로, 실제 호출의 결과를 정확히 확인할 수 있습니다.

> [!NOTE] 팁
> 드라이런 요청에도 표준 API 속도 제한이 적용됩니다.

## 도구 루프 구성하기 {#compose-a-tool-loop}

에이전트와 자동화를 위한 안정적인 패턴:

1. `POST /v1/routers`로 구성을 만들거나 업데이트하세요(또는 기존 ID의 설정을 패치하세요).
2. 선택적으로, 실제로 사용할 모달리티 엔드포인트(`/v1/generate/video`, `/v1/generate/image` 또는 `/v1/generate/audio`)에서 사용할 `input`과 동일한 값으로 HTTP `dryRun: true` 드라이런을 실행하세요.
3. `routing.model`, `routing.estimatedCost`, `routing.resolvedSettings`를 읽고, 선택이나 비용이 잘못되었다면 구성이나 입력을 조정하세요.
4. 실제 생성 엔드포인트를 호출한 다음(SDK `generate.video.create`, `generate.image.create`, `generate.audio.create` 또는 `dryRun` 없는 HTTP) 작업을 기다리세요(`waitForTaskOutput` / `wait_for_task_output` 또는 `GET /v1/tasks/:id` 폴링).
5. [적합한 모델 없음](#no-eligible-model) 오류가 발생하면 허용 목록을 넓히거나, 해당 모달리티의 크레딧 상한을 높이거나, 화면 비율이나 길이를 완화한 다음 다시 드라이런하세요.

`dryRun`을 제외하고 드라이런과 실제 페이로드를 동일하게 유지하여, 확인한 라우팅 결정이 실제 청구되는 내용과 일치하도록 하세요.

## 조건에 맞는 모델이 없음 {#no-eligible-model}

구성의 제약 조건과 요청을 함께 만족하는 모델이 없으면 요청이 실패할 수 있습니다. 오류는 적합한 모델을 모두 제외한 제약 조건을 알려 줍니다. 예를 들어 생성당 최대 크레딧과 요청한 길이로 인해 적합한 모델이 남지 않는 경우입니다.

해결하려면 개발자 포털에서 구성을 업데이트하여 제약 조건을 조정하세요. 보통 사용할 모델을 추가하거나 해당 모달리티의 생성당 최대 크레딧을 늘리면 됩니다. 사용 가능한 설정은 [Model Router 구성하기](/model-routers/configuration)를 참고하세요.
