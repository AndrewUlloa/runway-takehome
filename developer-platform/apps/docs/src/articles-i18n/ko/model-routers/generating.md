---
outdated: true
title: 라우터로 생성하기
summary: 라우터의 ID와 원하는 것을 보내세요. 실행된 모델과 비용이 응답에 나옵니다.
type: guide
updated: 2026-12-30
related:
  - /model-routers/configuration: 라우터가 고를 수 있는 모델 바꾸기
  - /guides/task-lifecycle: 결과 기다리기
  - /errors/troubleshooting: 실패한 요청 해결하기
---

## 시작하기 전에 {#before-you-start}

[라우터](/model-routers/configuration)가 필요합니다. 이 샘플은 설정 ID `preview-fast`를 사용하므로 내 ID로 바꾸세요.

비율은 `aspectRatio`로 `16:9`처럼 보내세요. 개별 모델이 `ratio`에 쓰는 `1280:720` 같은 크기는 여기에서 쓸 수 없습니다.

## 동영상 만들기 {#make-a-video}

내 이미지로 동영상을 시작하려면 `role`을 `first`로 설정하세요.

::sample router-video

## 이미지 만들기 {#make-an-image}

`outputCount`로 최대 10장까지 요청하고 참조 이미지를 최대 16장까지 추가할 수 있습니다.

::sample router-image

## 오디오 만들기 {#make-audio}

::sample router-audio

`type`은 `promptText`의 의미를 정합니다.

| | |
| --- | --- |
| `speech` | 소리 내어 읽을 대본. `voice`로 읽을 목소리를 고릅니다. |
| `audio` | 만들 소리. 0.5~30초입니다. `referenceAudios`를 추가하거나 `loop`로 반복할 수 있습니다. |
| `music` | 노래 또는 연주곡. 3~600초입니다 |

## 무엇을 골랐는지 확인하기 {#see-what-it-picked}

응답에는 모델, 라우터, 목표, 크레딧 비용이 나옵니다. 그 모델의 [정상 가격](/guides/pricing)을 냅니다.

## 무료로 테스트하기 {#test-it-for-free}

`dryRun`을 추가하면 아무것도 만들지 않고 요금도 청구되지 않습니다. 고를 모델과 예상 비용을 받습니다. 실제 요청이 실패할 경우 이 요청도 똑같이 실패합니다.

::sample router-dry-run

SDK에는 아직 이 설정이 없어 SDK 샘플에서는 필드를 직접 추가합니다. 테스트 실행도 [한도](/guides/limits)에 포함됩니다.

## 에이전트가 고르게 하기 {#let-an-agent-choose}

스크립트나 에이전트가 스스로 라우터를 조정할 수 있습니다.

1. `/v1/routers`로 라우터를 만들거나 바꿉니다.
2. 실제로 보낼 입력 그대로 테스트 실행을 합니다.
3. `routing` 아래의 `model`, `estimatedCost`, `resolvedSettings`를 읽습니다.
4. 설정을 바꿔 다시 시도하거나 실제 요청을 보냅니다.

## 조건에 맞는 모델이 없음 {#no-eligible-model}

라우터와 요청에 모두 맞는 모델이 없습니다. 오류에는 남은 모델을 없앤 규칙이 나옵니다. 다음을 할 수 있습니다.

- 더 많은 모델을 허용하세요.
- 그 종류의 출력에 대한 가격 한도를 올립니다.
- 더 짧은 동영상이나 더 흔한 비율처럼 요구 조건을 줄입니다.
