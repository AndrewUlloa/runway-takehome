---
outdated: true
title: 핵심 개념
summary: 아바타는 캐릭터입니다. 세션은 그 캐릭터와의 통화 한 번입니다. 나머지는 모두 이 두 가지에서 나옵니다.
type: concept
updated: 2026-12-30
related:
  - /characters/create-your-own: 아바타 만들기
  - /characters/integration: 앱에서 세션 시작하기
  - /characters/documents: 지식 주기
---

## 아바타와 세션 {#avatars-and-sessions}

| | |
| --- | --- |
| 아바타 | 캐릭터 자체. 사진, 목소리, 성격, 문서가 있습니다. 한 번만 만듭니다. |
| 세션 | 사람과 아바타 사이의 실시간 통화 한 번. 통화할 때마다 새로 만듭니다. |

`maxDuration`을 설정하지 않으면 세션은 5분 동안 이어집니다. 10초부터 30분까지 고를 수 있습니다.

## 세션에서 일어나는 일 {#what-happens-in-a-session}

```states
# 준비
NOT_READY: Runway가 통화를 준비하는 중
READY: 연결할 수 있음
# 통화 중
RUNNING: 사람과 아바타가 대화하는 중
# 완료됨
COMPLETED: 통화가 정상적으로 끝남
FAILED: 실패 코드 확인
CANCELLED: 직접 중단함
```

`READY`가 될 때까지 1초에 한 번 정도 세션을 확인하세요. `queued`가 true이면 빈 자리를 기다리는 중입니다.

`READY`가 되면 `sessionKey`를 받습니다. 이 키로 브라우저를 통화에 연결하는 정보를 가져오세요.

> [!WARNING] 한 번만 가져올 수 있습니다
> 그 뒤에 연결이 실패하면 새 세션을 만드세요. 이전 세션은 다시 쓸 수 없습니다.

## 아바타 만들기 {#create-an-avatar}

개발자 포털의 **Characters**에서 만들거나 코드로 만들 수 있습니다. 결과는 같습니다.

::sample support-avatar

### 사진 {#the-picture}

- 카메라를 바라보는 얼굴 하나가 가운데 근처에 있는 사진을 쓰세요.
- 밝고 얼굴을 가리는 것이 없는 사진을 고르세요.
- 1088x704픽셀이 알맞은 크기입니다.

사진, 그림, 마스코트 모두 됩니다. 실제 인물이라면 먼저 허락을 받으세요.

### 목소리 {#the-voice}

개발자 포털에서 들어 볼 수 있는 준비된 목소리가 있습니다. 그중 세 가지입니다.

| | |
| --- | --- |
| `clara` | 부드럽고 친근함 |
| `victoria` | 단호하고 전문적임 |
| `vincent` | 차분하고 자신감 있음 |

[목소리를 디자인하거나 복제](/characters/custom-voice)할 수도 있습니다.

## 통화 한 번만 바꾸기 {#change-it-for-one-call}

아바타에 설정한 성격과 첫마디는 기본값입니다. 세션에 다른 내용을 보내면 이름을 부르며 인사하거나 계정 정보를 아바타에게 알려 줄 수 있습니다. 아바타 자체는 바뀌지 않습니다.

::sample session-with-overrides

```fields
personality | string | optional | 이 통화에서의 행동 방식. 최대 10,000자.
startScript | string | optional | 처음에 할 말. 최대 2,000자.
```

둘 중 하나라도 바꾸면 세션이 준비되는 데 조금 더 걸릴 수 있습니다.

## 나중에 통화 내용 읽기 {#read-a-call-afterwards}

세션 ID는 대화 ID이기도 하므로 저장해 두세요. 통화가 끝나면 이 ID로 대화 내용과 녹화 링크를 받을 수 있습니다.

::sample conversation-transcript

녹화 링크는 24~48시간 뒤 작동을 멈춥니다. 대화를 다시 요청하면 새 링크를 받습니다. 녹화가 없으면 `recordingUrl`은 null입니다.

> [!NOTE] 먼저 사람들에게 알리세요
> 대화 기록과 녹화는 개인 데이터입니다. 통화가 시작되기 전에 보관한다는 사실을 알리고 [데이터와 보관](/policies/data-and-retention)을 읽으세요.
