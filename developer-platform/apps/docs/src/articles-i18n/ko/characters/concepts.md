---
title: 핵심 개념
summary: 아바타, 세션, 목소리 구성, 실시간 아키텍처 등 Runway Characters의 핵심 개념을 알아보세요. 대화 기록은 개발자 포털에서 미리 보거나 대화 API로 가져올 수 있습니다.
type: concept
updated: 2026-12-30
related:
  - /characters/create-your-own: 아바타 만들기
  - /characters/integration: 앱에서 세션 시작하기
  - /characters/documents: 지식 주기
---

## 아바타와 세션 {#avatars-and-sessions}

Characters API로 개발하려면 아바타와 세션의 차이를 이해하는 것이 중요합니다.

**아바타**는 외모, 목소리, 성격이 정해진 지속적인 페르소나입니다. 참조 이미지 한 장으로 아바타를 정의하세요. 실사 인물부터 애니메이션 마스코트, 스타일화된 브랜드 캐릭터까지 모든 시각적 스타일을 사용할 수 있습니다. 목소리, 성격, 지식 베이스, 대화 동작을 구성할 수 있습니다.

**세션**은 실시간 대화를 위한 라이브 WebRTC 연결입니다. 각 세션은 한 번의 상호작용을 위해 사용자와 아바타를 연결합니다. 세션의 최대 길이는 5분입니다.

## 세션 수명 주기 {#session-lifecycle}

세션은 정해진 상태를 거쳐 진행됩니다.

```text 세션 수명 주기
                    ┌───────────┐
         ┌──────────┤ NOT_READY ├──────────┐
         │          └─────┬─────┘          │
         │                │                │
         ▼                ▼                ▼
     CANCELLED          READY           FAILED
                       ┌──┴──┐
                       │     │
                       ▼     ▼
                    RUNNING FAILED
                    ┌──┴──┐
                    │     │
                    ▼     ▼
                COMPLETED CANCELLED
```

| 상태 | 설명 |
| - | - |
| `NOT_READY` | 세션을 준비하는 중입니다. 준비될 때까지 폴링하세요. |
| `READY` | 세션에 연결할 준비가 되었습니다. `sessionKey`를 사용할 수 있습니다. |
| `RUNNING` | WebRTC 연결이 활성화되어 있습니다. 대화가 진행 중입니다. |
| `COMPLETED` | 대화가 끝난 후 세션이 정상적으로 종료되었습니다. |
| `FAILED` | 세션에서 오류가 발생했습니다. 자세한 내용은 `failure` 필드를 확인하세요. |
| `CANCELLED` | 세션이 완료되기 전에 명시적으로 취소되었습니다. |

> [!NOTE] 한 번만 사용 가능
> 세션 자격 증명은 한 번만 가져올 수 있습니다. 자격 증명을 가져온 후 WebRTC 연결에 실패하면 새 세션을 만들어야 합니다.

## 캐릭터 만들기 {#creating-a-character}

### 개발자 포털 {#developer-portal}

[개발자 포털](/console/keys)은 캐릭터를 관리하는 시각적 인터페이스를 제공합니다.

1. **Characters** 탭으로 이동하세요
2. **Create a Character**를 클릭하세요
3. 참조 이미지 한 장으로 캐릭터를 정의하세요
4. 목소리, 성격, 지식 베이스, 대화 동작을 구성하세요
5. 배포하기 전에 미리 보고 테스트하세요

포털에서는 사용 가능한 목소리를 미리 듣고 세션 녹화도 확인할 수 있습니다.

> [!NOTE] 포털 = API
> 개발자 포털에서 볼 수 있는 모든 기능은 API로도 할 수 있습니다. 포털은 여러분이 사용할 수 있는 것과 동일한 공개 API를 기반으로 만들어졌습니다.

### API {#api}

자동화된 워크플로나 동적 아바타 생성을 위해 프로그래밍 방식으로 아바타를 만들고 관리하세요.

::sample support-avatar

아바타 관리 엔드포인트의 전체 목록은 [API 레퍼런스](/api)를 참고하세요.

## 통화별 재정의 {#per-call-overrides}

아바타에 설정한 `personality`와 `startScript`는 **기본값**입니다. 세션을 만들 때 두 필드 중 하나를 재정의하여 아바타 자체를 수정하지 않고도 특정 통화자에게 맞게 대화를 조정할 수 있습니다.

이 필드를 생략하면 이전과 같이 아바타의 값이 사용됩니다. 기존 통합과 완전히 호환됩니다.

각 통화에 사용자별 동적 컨텍스트를 전달하고 싶을 때 유용합니다. 예를 들어 하나의 상담원 아바타가 모든 통화자의 이름을 부르며 인사하고 계정 정보에 맞춰 대응할 수 있습니다.

::sample session-with-overrides

| 필드 | 유형 | 설명 |
| - | - | - |
| `personality` | 문자열(선택 사항) | 이 세션에서 아바타의 시스템 프롬프트를 재정의합니다. 최대 10,000자입니다. |
| `startScript` | 문자열(선택 사항) | 이 세션에서 아바타의 첫 메시지를 재정의합니다. 최대 2000자입니다. |

> [!NOTE] 준비 시간
> `personality` 또는 `startScript`를 재정의하여 만든 세션은 아바타의 기본값을 사용하는 세션보다 `READY` 상태가 되기까지 조금 더 오래 걸릴 수 있습니다. 폴링 로직에서 이를 고려하세요.

## 참조 이미지 가이드라인 {#reference-image-guidelines}

파인튜닝 없이 이미지 한 장으로 표현력 있는 아바타를 생성하세요. 최상의 결과를 얻으려면 다음을 참고하세요.

* **모든 시각적 스타일 사용 가능**: 실사 인물, 애니메이션 마스코트, 스타일화된 브랜드 캐릭터
* 조명이 좋은 고품질 이미지를 사용하세요
* 얼굴이 뚜렷하게 보이고 가운데에 있는지 확인하세요
* 여러 사람이 있거나 가려진 이미지는 피하세요
* 권장 화면 비율: 1088×704

## 목소리 구성 {#voice-configuration}

음성 프리셋으로 아바타의 목소리를 구성하세요. 아바타는 자연스러운 말투와 립싱크를 포함한 풍부한 대화 표현을 지원합니다. 몇 가지 예는 다음과 같습니다.

| 프리셋 ID | 이름 | 스타일 |
| - | - | - |
| `clara` | Clara | 부드럽고 친근함 |
| `victoria` | Victoria | 단호하고 전문적임 |
| `vincent` | Vincent | 박식하고 권위 있음 |

```ts Node
voice: {
  type: 'runway-live-preset',
  presetId: 'clara',
}
```

```python Python
voice={
  'type': 'runway-live-preset',
  'preset_id': 'clara',
}
```

사용 가능한 모든 목소리는 [개발자 포털](/console/keys)에서 미리 들을 수 있습니다. [텍스트 프롬프트로 맞춤 목소리를 디자인하거나 오디오 샘플에서 복제](/characters/custom-voice)할 수도 있습니다.

## 대화 기록 및 녹화 {#conversation-transcripts-and-recordings}

대화가 끝나면 [개발자 포털](/console/keys)에서 캐릭터를 열고 지난 대화를 살펴보며 **대화 기록**을 확인할 수 있습니다.

`POST /v1/realtime_sessions`로 통화를 만들었다면 반환된 세션 ID가 나중에 대화 API에서 사용하는 대화 ID이기도 합니다. 즉, 세션 생성 시의 `sessionId`가 대화 기록과 녹화를 가져올 때의 `conversationId`가 됩니다.

프로그래밍 방식으로 대화 기록을 가져오거나 내보내려면 공개 API의 대화 엔드포인트를 호출하세요(응답 구조와 SDK 예제는 [API 레퍼런스](/api)에 있습니다).

```text HTTP
GET /v1/avatars/{id}/conversations
GET /v1/avatars/{id}/conversations/{conversationId}
```

목록 엔드포인트로 캐릭터의 지난 세션을 살펴보세요. 대화 상세 엔드포인트로는 전체 `transcript`와, 사용 가능한 경우 대화 녹화를 다운로드할 수 있는 `recordingUrl`을 가져올 수 있습니다.

::sample conversation-transcript

`recordingUrl`은 임시 URL입니다. 만료되었다면 대화를 다시 가져와 새 다운로드 URL을 받으세요.
