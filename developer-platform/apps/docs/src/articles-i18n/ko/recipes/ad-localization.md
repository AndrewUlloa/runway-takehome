---
title: Ad Localization
summary: Ad Localization 레시피는 기존 광고 이미지를 대상 언어로 현지화합니다. 비주얼 크리에이티브와 레이아웃을 유지하면서 화면의 메시지를 조정합니다.
type: recipe
updated: 2026-12-30
related:
  - /recipes/marketing-stock-image: 브랜드에 맞는 스톡 이미지
  - /recipes/product-campaign-image: 제품 사진으로 만드는 캠페인 비주얼
---

```facts
비용: $0.21
결과물: 이미지 한 장
보낼 것: 이미지 광고 한 장
버전: `2026-06`
```

::playground

**Ad Localization** 레시피는 기존 광고 이미지를 대상 언어로 현지화합니다. 참조 광고와 `targetLanguage` 코드를 제공하면, 비주얼 크리에이티브와 레이아웃을 유지하면서 화면의 텍스트를 조정한 현지화 버전을 반환합니다.

## 작동 방식 {#how-it-works}

현지화할 광고의 `referenceImage`와 ISO 스타일의 `targetLanguage` 코드(예: 일본어는 `ja`, 스페인어는 `es`)를 제공하세요. 레시피는 작업을 반환하며, 완료를 기다리면 현지화된 출력 이미지를 받을 수 있습니다.

## 입력 {#inputs}

| 입력 | 필수 | 설명 |
| - | - | - |
| `version` | 예 | 워크플로 버전. 동작을 고정하려면 `2026-06`처럼 날짜가 지정된 버전을, 최신 안정 버전을 따라가려면 `unsafe-latest`를 사용하세요. |
| `referenceImage` | 예 | 현지화할 참조 광고 이미지(`{ uri }` 형식). |
| `targetLanguage` | 예 | 대상 언어 코드. 예: `ja`, `es`, `zh`, `zh-Hant`, `fr`, `de`, `ko`, `pt`, `ar` 및 레시피가 지원하는 기타 코드. |

`uri`는 HTTPS URL, Runway 업로드 URI 또는 [데이터 URI](/assets/inputs#images)를 받습니다.

## 예시 {#example}

::sample ad-localization

SDK 예제는 완성된 출력을 기다립니다. cURL에서는 `GET /v1/tasks/{id}`를 폴링하여 상태와 출력 이미지 URL을 확인하세요. [API 사용하기](/guides/using-the-api)를 참고하세요.

## 최상의 결과를 위한 팁 {#tips-for-best-results}

* 화면의 텍스트가 잘 읽히는 고해상도 원본 광고를 사용하세요.
* 현지화하려는 시장에 맞는 `targetLanguage`를 선택하세요. 코드는 ISO 스타일입니다(예: `Japanese`가 아니라 `ja`).
* 타이포그래피와 대비가 뚜렷한 원본 광고가 지나치게 양식화된 레이아웃보다 더 안정적으로 현지화됩니다.
* 이미지 입력에 대한 안내는 [참조 미디어 지침](/recipes/reference-media)을 참고하세요.

## 레퍼런스 {#reference}

- [Ad Localization API 레퍼런스](/api/ad-localization): 대화형 탐색기에서 전체 요청 및 응답 스키마를 확인하세요.
