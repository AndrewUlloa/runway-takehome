---
outdated: true
title: Marketing Stock Image
summary: 캠페인을 설명하면 이미지를 최대 네 장까지 받습니다. 로고가 있으면 참고로 쓸 수 있습니다.
type: recipe
updated: 2026-12-30
related:
  - /recipes/product-campaign-image: 이미지에 실제 제품 그대로 담기
  - /guides/image: 직접 모델 고르기
  - /guides/pricing: 이미지 한 장의 가격 비교하기
---

```facts
비용: $0.09부터
결과물: 이미지 1~4장
보낼 것: 브리프
버전: `2026-06`
```

::playground

## 받게 되는 결과 {#what-you-get}

페이지, 광고, 게시물에 바로 쓸 수 있는 완성된 이미지입니다. 따로 요청하지 않으면 고품질로 네 장을 받습니다.

## 입력 선택하기 {#choose-your-inputs}

```fields
prompt | string | required | 보여 줄 사람과 물건, 이미지를 쓸 곳, 분위기. 최대 3,500자.
version | string | required | `2026-06` 또는 `unsafe-latest`.
referenceImage | object | optional | 모습의 기준이 될 로고.
outputCount | integer | optional | 1~4장. 비워 두면 4장입니다.
quality | string | optional | `low`, `medium` 또는 `high`. 비워 두면 `high`입니다.
```

## 실행하기 {#run-it}

::sample marketing-stock-image

## 적은 비용으로 아이디어 시험하기 {#try-ideas-for-less}

브리프가 마음에 들 때까지 낮은 품질로 한 장씩 요청하세요. 그런 다음 `high`로 다시 실행하세요.

::sample stock-image-single

## 더 나은 결과 얻기 {#get-a-better-result}

- "왼쪽에 빈 공간"처럼 글이 들어갈 자리를 적으세요.
- 주제뿐 아니라 대상과 채널도 적으세요.

## 비용 {#what-it-costs}

호출마다 8크레딧에 이미지 한 장당 가격이 더해집니다.

| 품질 | 이미지당 | 한 장 | 네 장 | 한 장에 걸리는 시간 |
| --- | --- | --- | --- | --- |
| `low` | 1크레딧 | $0.09 | $0.12 | 약 45초 |
| `medium` | 5크레딧 | $0.13 | $0.28 | 약 75초 |
| `high` | 20크레딧 | $0.28 | $0.88 | 약 3분 |

이미지를 한 장씩 따로 만들기 때문에 장수가 많을수록 오래 걸립니다.
