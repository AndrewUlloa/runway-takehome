---
outdated: true
title: Characters
summary: 실시간으로든 동영상에서든 말하는 캐릭터입니다.
type: model
makes: realtime
added: 2026-08-06
updated: 2026-12-30
related:
  - /characters/quickstart: 몇 분 만에 캐릭터와 대화하기
  - /guides/pricing#characters: 세션 비용
---

```facts
모델 ID: `gwm1_avatars`
가격: 시작할 때 $0.02, 그다음 6초마다 $0.02
제작사: Runway
```

::playground

## 하는 일 {#what-it-does}

- 사이트 방문자와 나누는 [실시간 대화](/characters).
- 캐릭터가 대본을 읽거나 녹음을 따라 하는 동영상.

실시간 세션은 10초에서 30분까지입니다. 상대는 캐릭터를 보고 들을 수 있으며, 캐릭터가 대답합니다.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 대본 | 최대 5,000자 |
| 실시간 세션 | 10초~30분 |
| 성격 | 최대 10,000자 |
| 도구 | 최대 20 |

## 가격 {#price}

| | |
| --- | --- |
| 실시간 세션 | 시작할 때 2크레딧, 그다음 6초마다 2크레딧 |
| 동영상 | 3초마다 1크레딧, 최소 2크레딧 |
| 글로 쓴 대본 | 50자마다 1크레딧 추가 |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Runway. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

### 동영상 만들기 {#make-a-video}

::sample avatar-video

### 실시간 세션 시작하기 {#start-a-live-session}

::sample create-realtime-session
