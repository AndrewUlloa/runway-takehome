---
title: 프로젝트 및 환경
summary: 앱마다 프로젝트를 하나씩 쓰세요. 요금은 조직이 한꺼번에 내고, 프로젝트별로 지출 한도를 정할 수 있습니다.
type: concept
updated: 2026-12-30
related:
  - /usage/organizations-and-roles: 누가 무엇을 할 수 있는지 정하기
  - /guides/api-keys: 키 만들고 교체하기
  - /usage/request-tags: 한 프로젝트 안에서 사용량 나누기
---

## 어디에 무엇이 속하나 {#what-belongs-where}

| Organization | Project |
| --- | --- |
| 크레딧과 결제 | API 키 |
| [티어](/usage/tiers)와 한도 | 사용량과 지난 요청 |
| [멤버와 역할](/usage/organizations-and-roles) | 월 지출 한도(설정한 경우) |

모든 프로젝트가 같은 크레딧을 쓰고 같은 한도를 공유합니다. 프로젝트를 늘려도 어느 쪽도 늘어나지 않습니다.

> [!NOTE] 제안
> Runway에는 아직 조직 기능이 없습니다. 지금은 프로젝트마다 크레딧, 한도, 멤버, 키가 따로 있습니다.

## 환경을 나누는 방법 선택하기 {#choose-how-to-separate-your-environments}

| 비교 | 프로젝트 하나, 환경마다 키 | 환경마다 프로젝트 |
| --- | --- | --- |
| 지출 | 둘을 합쳐 한도 하나 | 각각의 한도 |
| 한도 | 공유하므로 테스트가 프로덕션을 느리게 할 수 있음 | 역시 공유 |
| 사용량 | 키나 [태그](/usage/request-tags)로 필터링 | 프로젝트별로 확인 |
| 적합한 경우 | 작은 팀과 초기 작업 | 실제 사용자가 있는 앱 |

## 스테이징과 프로덕션 설정하기 {#set-up-staging-and-production}

1. "Acme staging"과 "Acme production"처럼 각각 프로젝트를 만드세요.
2. 스테이징의 월 한도를 낮게 설정하세요. 그러면 실수가 있어도 프로덕션에 필요한 크레딧을 쓰지 않습니다.
3. 각 프로젝트에 키를 하나씩 만들고, 그 키를 쓰는 서버의 이름을 붙이세요.
4. 둘 다 `RUNWAYML_API_SECRET`이라는 같은 이름으로 각 서버의 설정에 저장하세요. 그러면 코드는 그대로 유지됩니다.

새 조직은 [티어 1](/usage/tiers)에서 시작하므로 출시 전에 크레딧을 구매하세요.
