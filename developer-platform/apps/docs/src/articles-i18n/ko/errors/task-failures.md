---
outdated: true
title: 실패한 작업 해결하기
summary: 작업의 failureCode를 확인하세요. 요청을 바꿔야 하는지, 다시 보내야 하는지 알 수 있습니다.
type: guide
updated: 2026-12-30
related:
  - /errors/errors: 작업이 시작되기 전에 요청을 막는 오류
  - /api-details/moderation: Runway가 확인하고 차단하는 것
  - /assets/inputs: 보내는 파일의 한도
---

## 코드 찾기 {#find-the-code}

실패한 작업은 상태가 `FAILED`이고, `failure`에 메시지가, `failureCode`에 코드가 들어 있습니다. 프로그램에서는 코드를 사용하세요. 메시지는 바뀔 수 있습니다.

## 다시 시도할 것 {#which-ones-to-retry}

터미널에서는 명령이 `Code:` 뒤에 코드를 출력합니다.

| 코드의 시작 부분 | 의미 | 다시 시도할까요? |
| --- | --- | --- |
| `SAFETY` | 프롬프트, 파일 또는 결과가 차단되었습니다 | 아니요. 먼저 내용을 바꾸세요. |
| `INPUT_PREPROCESSING.SAFETY.TEXT` | 프롬프트가 차단되었습니다 | 아니요. 먼저 내용을 바꾸세요. |
| `INPUT_PREPROCESSING.INTERNAL` | 검사 자체가 실패했습니다 | 예, 잠시 후 |
| `INTERNAL.BAD_OUTPUT` | 결과의 품질이 충분하지 않았습니다 | 예, 프롬프트를 바꾼 뒤 |
| `ASSET.INVALID` | 파일이 모델에 맞지 않습니다 | 아니요. 파일을 고치세요. |
| `THIRD_PARTY.UNAVAILABLE` | 모델 제공업체가 중단되었습니다 | 예, 나중에 |
| `INTERNAL` | Runway에서 문제가 발생했습니다 | 예, 잠시 후 |

## SAFETY {#safety}

Runway의 검사에서 요청이나 결과가 차단되었습니다. `SAFETY.INPUT`은 보낸 내용을, `SAFETY.OUTPUT`은 모델이 만든 내용을 뜻합니다. `TEXT` 같은 마지막 부분은 원인을 짐작하게 해 줍니다. 틀릴 수 있으므로 조사에만 쓰고 사용자에게는 보여 주지 마세요.

> [!WARNING] 차단된 입력에는 크레딧이 사용됩니다
> 다른 실패에는 크레딧을 돌려주지만 `SAFETY.INPUT`에는 돌려주지 않습니다. 차단된 요청이 너무 많으면 [계정이 정지](/api-details/moderation)될 수도 있습니다.

## INPUT_PREPROCESSING.SAFETY.TEXT {#input-preprocessing-safety-text}

모델이 실행되기 전에 프롬프트가 차단되었습니다. 바꾼 다음 다시 보내세요.

## INPUT_PREPROCESSING.INTERNAL {#input-preprocessing-internal}

프롬프트가 아니라 검사 자체가 실패했습니다. 잠시 기다린 뒤 같은 요청을 보내세요.

## INTERNAL.BAD_OUTPUT {#internal-bad-output}

모델이 만든 결과가 Runway의 품질 검사를 통과하지 못했습니다. 가장 흔한 코드는 `INTERNAL.BAD_OUTPUT.01`입니다. 다음 원인이 있는지 살펴본 뒤 다시 시도하세요.

- 보낸 이미지나 동영상 위에 로고, 워터마크, 글자가 있습니다.
- 프롬프트가 화면 속에 글자를 넣어 달라고 합니다.
- 프롬프트가 장면을 설명하지 않고 모델에게 프롬프트를 써 달라고 합니다.

## ASSET.INVALID {#asset-invalid}

파일이 이 모델에 맞지 않습니다. 크기, 길이, 비율을 모델 페이지와 비교해 확인하세요. 같은 파일은 또 실패합니다.

## THIRD_PARTY.UNAVAILABLE {#third-party-unavailable}

이 모델을 운영하는 회사가 응답하지 못했습니다. 몇 분 기다리세요. 기다릴 수 없다면 다른 모델이나 [Model Router](/model-routers)를 사용하세요.

## INTERNAL {#internal}

Runway에서 문제가 발생했습니다. 코드가 비어 있어도 같은 뜻입니다. 기다린 다음 요청을 다시 보내세요.
