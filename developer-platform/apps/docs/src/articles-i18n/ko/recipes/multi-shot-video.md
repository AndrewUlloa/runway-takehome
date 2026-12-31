---
title: Multi-Shot Video
summary: Multi-Shot Video 레시피는 Runway의 멀티샷 워크플로를 활용하여 여러 숏을 전환하는 동영상을 생성하고, 더 풍부한 제품 및 브랜드 스토리를 전달합니다.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-ad: Product Ad
  - /recipes/product-swap: Product Swap
---

```facts
비용: 초당 $0.13 또는 $0.17
결과물: 동영상 한 개
보낼 것: 이야기 또는 장면 목록
버전: `2026-06`
```

::playground

**Multi-Shot Video** 레시피는 Runway의 멀티샷 워크플로를 활용하여 장면을 전환하는 여러 숏으로 구성된 동영상을 생성합니다. 제품 스토리, 브랜드 영상, 다양성과 속도감이 필요한 시퀀스처럼 하나의 연속 테이크로 충분하지 않을 때 사용하세요.

## 작동 방식 {#how-it-works}

모드를 선택하세요. **auto** 모드에서는 스토리 프롬프트 하나를 제공하면 레시피가 이를 여러 숏으로 나눕니다. **custom** 모드에서는 3~5개의 숏 목록을 직접 제공하면 레시피가 다듬고 조합합니다. 어느 쪽이든 레시피는 완성된 출력을 기다릴 수 있는 작업을 반환합니다.

## 입력 {#inputs}

| 입력 | 필수 | 설명 |
| - | - | - |
| `mode` | 예 | `auto`는 스토리 프롬프트를 숏으로 나누고, `custom`은 제공한 숏 목록을 다듬습니다. |
| `version` | 예 | 워크플로 버전. 동작을 고정하려면 `2026-06`처럼 날짜가 지정된 버전을, 최신 안정 버전을 따라가려면 `unsafe-latest`를 사용하세요. |
| `prompt` | auto 전용 | 숏으로 나눌 스토리 프롬프트(최대 2500자). |
| `shots` | custom 전용 | 3~5개 숏의 순서가 지정된 목록으로, 각각 `prompt`(3~512자)와 초 단위 `duration`이 있습니다. 숏별 길이의 합은 `duration`과 같아야 합니다. |
| `firstFrame` | 아니요 | 출력 동영상의 첫 프레임으로 사용할 선택적 이미지(`{ uri }` 형식). |
| `ratio` | 아니요 | 출력 크기. 720p 비율(`1280:720`, `720:1280`, `960:960`)은 standard 등급을, 1080p 비율(`1920:1080`, `1080:1920`, `1440:1440`)은 pro 등급을 사용합니다. 기본값은 `1280:720`입니다. |
| `duration` | 아니요 | 총 출력 길이(초): `5`, `10` 또는 `15`. 기본값은 10입니다. |
| `audio` | 아니요 | 오디오 생성 여부. 기본값은 `true`입니다. |

## 예시 {#example}

auto 모드는 하나의 스토리 프롬프트를 여러 숏으로 나눕니다.

::sample multi-shot-video

custom 모드는 제공한 숏 목록을 다듬고 조합합니다. 숏별 길이의 합은 `duration`과 같아야 합니다.

::sample multi-shot-custom

SDK 예제는 완성된 출력을 기다립니다. cURL에서는 `GET /v1/tasks/{id}`를 폴링하여 상태와 출력 동영상 URL을 확인하세요. [API 사용하기](/guides/using-the-api)를 참고하세요.

## 최상의 결과를 위한 팁 {#tips-for-best-results}

* 숏마다 명확한 아이디어 하나만 작성하고 각 숏의 프롬프트를 단일 장면에 집중시키세요.
* custom 모드에서는 재생하려는 순서대로 숏을 배열하세요. 레시피는 순서를 유지합니다.
* custom 모드에서는 각 숏의 `duration`을 더한 값이 전체 `duration`과 같은지 확인하세요.
* 시각적 일관성을 위해 모든 숏에서 같은 제품 또는 스타일 표현을 사용하세요.
* 자세한 내용은 [참조 미디어 지침](/recipes/reference-media)을 참고하세요.

## 레퍼런스 {#reference}

- [Multi-Shot Video API 레퍼런스](/api/multi-shot-video): 대화형 탐색기에서 전체 요청 및 응답 스키마를 확인하세요.
