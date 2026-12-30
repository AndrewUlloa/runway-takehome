---
title: Marketing Stock Image
summary: Marketing Stock Image 레시피는 텍스트 브리프와 선택적 브랜드 로고로 완성도 높고 브랜드에 맞는 마케팅 스톡 이미지를 생성합니다. 반환할 이미지 수와 품질 대비 지연 시간을 조절할 수 있습니다.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-campaign-image: 제품 중심의 캠페인 비주얼
  - /recipes/product-ad: 제품 숏 동영상
---

```facts
비용: $0.09부터
결과물: 이미지 1~4장
보낼 것: 브리프
버전: `2026-06`
```

::playground

**Marketing Stock Image** 레시피는 텍스트 브리프로 완성도 높은 마케팅 스톡 이미지를 생성합니다. 필요한 피사체, 대상, 채널, 분위기를 설명하고 선택적으로 브랜드 로고를 제공해 스타일을 안내하면, 촬영 없이 캠페인에 바로 쓸 수 있는 이미지를 반환합니다.

## 작동 방식 {#how-it-works}

원하는 마케팅 이미지를 설명하는 `prompt`를 제공하고, 선택적으로 결과를 안내할 브랜드 로고를 `referenceImage`로 제공하세요. 레시피는 하나 이상의 완성된 마케팅 스톡 이미지를 생성하고, 출력을 기다릴 수 있는 작업을 반환합니다.

기본적으로 레시피는 **`high`** 품질의 이미지 **4**개를 반환합니다. `outputCount`로 더 적은 변형(1~4)을 요청하고, `quality`(`low`, `medium` 또는 `high`)로 속도 및 비용과 충실도의 균형을 조절하세요.

## 입력 {#inputs}

| 입력 | 필수 | 설명 |
| - | - | - |
| `version` | 예 | 워크플로 버전. 동작을 고정하려면 `2026-06`처럼 날짜가 지정된 버전을, 최신 안정 버전을 따라가려면 `unsafe-latest`를 사용하세요. |
| `prompt` | 예 | 마케팅 이미지 브리프. 피사체, 대상, 채널, 원하는 분위기, 배경, 제약 조건을 설명하세요(최대 3500자). |
| `referenceImage` | 아니요 | 결과를 안내하는 선택적 브랜드 로고 이미지(`{ uri }` 형식). |
| `outputCount` | 아니요 | 생성할 이미지 수, `1`~`4`. 기본값은 `4`입니다. 이미지가 추가될 때마다 선택한 `quality` 등급의 크레딧이 더해지며, 프롬프트 처리 비용은 호출당 고정입니다. |
| `quality` | 아니요 | 생성 품질: `low`, `medium` 또는 `high`. 기본값은 `high`입니다. 값이 낮을수록 더 빠르고 저렴합니다. 아래 [예상 지연 시간](#expected-latency)을 참고하세요. |

`uri`는 HTTPS URL, Runway 업로드 URI 또는 [데이터 URI](/assets/inputs#images)를 받습니다.

## 예상 지연 시간 {#expected-latency}

`outputCount`를 `1`로 설정했을 때 작업 전체에 걸리는 일반적인 시간은 다음과 같습니다.

| `quality` | 일반적인 시간 |
| - | - |
| `low` | 약 40~45초 |
| `medium` | 약 65~75초 |
| `high` | 약 3분 |

시간은 프롬프트의 복잡성과 시스템 부하에 따라 달라집니다. 레시피는 각 이미지를 따로 생성하므로 `outputCount` 값이 높을수록 전체 작업 시간이 늘어납니다.

## 예시 {#example}

::sample marketing-stock-image

SDK 예제는 완성된 출력을 기다립니다. cURL에서는 `GET /v1/tasks/{id}`를 폴링하여 상태와 출력 이미지 URL들을 확인하세요. [API 사용하기](/guides/using-the-api)를 참고하세요.

## 단일 이미지 예제 {#single-image-example}

옵션이 하나만 필요하거나 더 빠르고 저렴한 생성을 원한다면 `outputCount`를 `1`로 설정하고 더 낮은 `quality`를 선택하세요.

::sample stock-image-single

## 최상의 결과를 위한 팁 {#tips-for-best-results}

* 브리프를 구체적으로 작성하세요. 피사체, 대상, 채널, 분위기, 배경을 명시하고 문구를 넣을 여백 같은 구도 요구 사항도 알려 주세요.
* 출력을 브랜드에 맞춰야 한다면 브랜드 로고를 `referenceImage`로 제공하세요.
* 기본 고품질 변형 4개 세트를 원하면 `outputCount`와 `quality`를 생략하세요. 더 빠르게 반복하거나 호출당 비용을 줄이려면 둘 중 하나를 낮추세요.
* 스톡 라이브러리에서 고르듯이 여러 변형을 생성하고 골라 보세요.
* 자세한 내용은 [참조 미디어 지침](/recipes/reference-media)을 참고하세요.

## 레퍼런스 {#reference}

- [Marketing Stock Image API 레퍼런스](/api/marketing-stock-image): 대화형 탐색기에서 전체 요청 및 응답 스키마를 확인하세요.
