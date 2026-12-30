---
outdated: true
title: Characters 빠른 시작
summary: 내 컴퓨터에서 샘플 앱을 실행하고 캐릭터와 영상 통화를 시작하세요.
type: guide
updated: 2026-12-30
related:
  - /characters/create-your-own: 내 캐릭터 사용하기
  - /characters/integration: 이미 있는 앱에 통화 추가하기
---

## 시작하기 전에 {#before-you-start}

[Node.js](https://nodejs.org) 18 이상, 마이크가 있는 브라우저, 그리고 다음 두 가지가 필요합니다.

1. [API 키](/console/keys). 다시 볼 수 없으므로 만들 때 복사하세요.
2. [크레딧](/console/billing). 통화를 시작할 때 $0.02, 이후 6초마다 $0.02가 듭니다.

## 샘플 앱 실행하기 {#run-the-sample-app}

::sample start-from-a-characters-template--next-js

마지막 줄을 실행하기 전에 `.env.example`을 `.env`로 복사하고 키를 붙여 넣으세요. 이 파일은 Git에 올리지 마세요.

React를 쓰지 않나요? 대신 여기서 시작하세요.

::sample start-from-a-characters-template--without-react

## 통화 시작하기 {#start-a-call}

1. `http://localhost:3000`을 여세요.
2. **Mina**를 선택하세요.
3. 브라우저에서 마이크를 허용한 다음 인사해 보세요.

Mina가 동영상 속에서 소리 내어 대답합니다. 통화가 열려 있는 동안 요금이 나오므로 다 쓰면 통화를 끝내세요.

## 통화가 시작되지 않는다면 {#if-the-call-doesnt-start}

| | |
| --- | --- |
| 키가 거부됨 | 키 전체를 다시 복사하고 [API 키](/console/keys)에서 아직 활성 상태인지 확인하세요. |
| 크레딧이 없음 | [결제](/console/billing)에서 추가한 다음 다시 시도하세요. |
| 소리가 나지 않음 | 브라우저에서 마이크를 쓸 수 있는지 확인하세요. |

더 많은 답은 [Characters 문제 해결하기](/characters/troubleshooting)에 있습니다.
