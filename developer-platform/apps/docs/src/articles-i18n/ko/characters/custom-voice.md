---
title: 맞춤 목소리
summary: 목소리를 디자인하거나 복제한 다음 음성 생성에 사용하거나 캐릭터에 지정하세요.
type: guide
updated: 2026-12-30
related:
  - /guides/audio: 소리로 할 수 있는 다른 모든 것
  - /characters/concepts#voice-configuration: 준비된 목소리
  - /policies/usage-rules: 모델별 규칙
---

Voices API를 사용하면 텍스트 프롬프트로 목소리를 디자인하거나 오디오 샘플에서 복제할 수 있습니다. 준비된 목소리로 오디오 전용 음성을 생성하거나 아바타에 지정하세요.

## 목소리 디자인 {#voice-design}

원하는 특징을 설명하여 목소리를 만드세요. 프롬프트에는 톤, 억양, 속도, 성격 같은 세부 사항을 포함해야 합니다.

::sample design-voice

| 매개변수 | 유형 | 설명 |
| - | - | - |
| `name` | 문자열 | 목소리의 이름입니다(최대 100자). |
| `from.type` | `"text"` | 텍스트 프롬프트로 목소리를 디자인함을 나타냅니다. |
| `from.prompt` | 문자열 | 원하는 목소리 특징에 대한 설명입니다. 20자 이상이어야 합니다. |
| `from.model` | 문자열 | 목소리 디자인 모델입니다. `eleven_ttv_v3`(최신) 또는 `eleven_multilingual_ttv_v2`를 사용하세요. |

## 목소리 복제 {#voice-cloning}

오디오 샘플에서 목소리를 복제하세요. 최상의 결과를 얻으려면 배경 소음이 적고 톤이 다양한 깨끗한 녹음을 제공하세요.

::sample clone-voice

오디오 샘플은 10초에서 5분 사이여야 합니다. 공개 HTTPS URL이나 `runway://` 업로드 URI(최대 10MB), 또는 `data:audio/...` 데이터 URI(최대 5MB)를 전달할 수 있습니다.

## 목소리 상태 {#voice-status}

목소리 생성은 비동기로 이루어집니다. `create`를 호출한 후 상태가 `READY`가 될 때까지 목소리를 폴링하세요.

::sample voice-status

| 상태 | 설명 |
| - | - |
| `PROCESSING` | 목소리를 생성하는 중입니다. 준비될 때까지 폴링하세요. |
| `READY` | 목소리가 준비되었습니다. `previewUrl`을 사용할 수 있습니다. |
| `FAILED` | 생성에 실패했습니다. `failureReason`을 확인하세요. |

## 맞춤 목소리로 음성 생성하기 {#generating-speech-with-a-custom-voice}

목소리가 `READY` 상태가 되면 해당 ID를 [텍스트 음성 변환 엔드포인트](/api/text-to-speech)에 사용하세요. 맞춤 목소리는 `eleven_v4`, `eleven_v4_turbo`, `eleven_v3`, `eleven_multilingual_v2`에서 사용할 수 있습니다.

다음 요청 본문을 `POST /v1/text_to_speech`로 보내고, 예시 ID를 Voices API가 반환한 `id`로 바꾸세요.

::sample speech-with-custom-voice

목소리는 요청과 동일한 API 프로젝트에 속해야 합니다. 아직 `PROCESSING` 상태이거나, 실패했거나, 삭제된 목소리는 음성 생성에 사용할 수 없습니다.

응답에는 작업 ID가 포함됩니다. 상태가 `SUCCEEDED`가 될 때까지 `GET /v1/tasks/{id}`를 조회한 후 `output`에서 생성된 오디오 URL을 읽으세요. [작업 폴링 및 SDK 헬퍼](/api-details/sdks)를 참고하세요.

Seed Audio는 저장된 목소리 ID 대신 `reference-audio` 클립을 사용합니다. 음성을 음성으로 엔드포인트는 프리셋 목소리만 받습니다.

## 아바타에 맞춤 목소리 지정하기 {#assigning-a-custom-voice-to-an-avatar}

목소리가 준비되면 목소리 유형을 `custom`으로 설정하고 목소리 ID를 제공하여 아바타에 지정하세요.

::sample avatar-set-voice

맞춤 목소리로 새 아바타를 바로 만들 수도 있습니다.

::sample avatar-with-custom-voice

## 목소리 목록 조회하기 {#listing-voices}

프로젝트의 모든 맞춤 목소리를 가져옵니다.

::sample voice-list

맞춤 목소리는 [개발자 포털](/console/keys)에서도 관리할 수 있습니다. 사용 가능한 모든 엔드포인트는 [API 레퍼런스](/api)를 참고하세요.
