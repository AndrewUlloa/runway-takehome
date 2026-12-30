---
outdated: true
title: 맞춤 목소리
summary: 목소리를 글로 설명하거나 녹음에서 복제해 음성이나 캐릭터에 사용하세요.
type: guide
updated: 2026-12-30
related:
  - /guides/audio: 소리로 할 수 있는 다른 모든 것
  - /characters/concepts#the-voice: 준비된 목소리
  - /policies/usage-rules: 모델별 규칙
---

## 목소리 설명하기 {#describe-a-voice}

톤, 억양, 속도, 분위기 등 목소리가 어떻게 들려야 하는지 적으세요. 20자 이상이어야 합니다.

::sample design-voice

```fields
name | string | required | 목소리의 이름. 최대 100자.
from.type | string | required | 설명해서 만드는 목소리라면 `text`.
from.prompt | string | required | 어떻게 들려야 하는지.
from.model | string | required | 가장 최신인 `eleven_ttv_v3` 또는 `eleven_multilingual_ttv_v2`.
```

## 목소리 복제하기 {#copy-a-voice}

잡음이 적고 말투에 변화가 있는 한 사람의 깨끗한 녹음을 쓰세요.

::sample clone-voice

| | |
| --- | --- |
| 길이 | 10초~5분 |
| 웹 링크 또는 [업로드한 파일](/assets/uploads) | 최대 10MB |
| 데이터 URI | 최대 5MB |

> [!WARNING] 먼저 허락을 받으세요
> 본인이 동의한 경우에만 목소리를 복제하세요.

## 준비될 때까지 기다리기 {#wait-until-its-ready}

새 목소리는 준비되는 데 시간이 조금 걸립니다. 상태가 `READY`가 될 때까지 확인하세요.

::sample voice-status

| | |
| --- | --- |
| `PROCESSING` | 아직 만드는 중 |
| `READY` | 사용할 수 있습니다. `previewUrl`을 재생하면 들어 볼 수 있습니다. |
| `FAILED` | `failureReason`을 읽고 다시 시도하세요 |

## 그 목소리로 음성 만들기 {#make-speech-with-it}

::sample speech-with-custom-voice

내 목소리는 `eleven_v4`, `eleven_v4_turbo`, `eleven_v3`, `eleven_multilingual_v2`에서 쓸 수 있습니다. 목소리와 요청은 같은 프로젝트에 속해야 합니다.

다르게 작동하는 것이 두 가지 있습니다. 음성을 음성으로 바꿀 때는 준비된 목소리만 쓸 수 있습니다. Seed Audio는 요청마다 보내는 녹음에서 목소리를 복제하므로 목소리 ID를 쓰지 않습니다.

## 캐릭터에 적용하기 {#give-it-to-a-character}

::sample avatar-set-voice

또는 캐릭터를 만들 때 목소리를 설정하세요.

::sample avatar-with-custom-voice

> [!NOTE] 카메라나 화면은 쓸 수 없습니다
> 맞춤 목소리를 쓰는 캐릭터는 상대의 [카메라나 화면](/characters/screens)을 볼 수 없습니다.

## 내 목소리 모두 보기 {#see-all-your-voices}

::sample voice-list
