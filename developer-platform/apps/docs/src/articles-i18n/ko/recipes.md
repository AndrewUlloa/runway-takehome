---
outdated: true
title: Recipes
summary: 호출 한 번으로 완성된 광고, 제품 이미지, 여러 장면의 동영상을 만드세요. 중간 단계는 Runway가 이미 해 두었습니다.
type: concept
updated: 2026-12-30
related:
  - /recipes/reference-media: 잘 작동하는 사진과 동영상 준비하기
  - /guides/pricing#recipes: 레시피별 비용
  - /workflows: 대신 나만의 단계 만들기
---

## 레시피 고르기 {#choose-a-recipe}

```cards
[Product Ad](/recipes/product-ad): 제품 사진을 짧은 동영상 광고로 만듭니다.
[Product Swap](/recipes/product-swap): 이미 있는 동영상에 새 제품을 넣습니다.
[Product UGC](/recipes/product-ugc): 소셜 게시물처럼 사람이 제품을 소개합니다.
[Product Campaign Image](/recipes/product-campaign-image): 제품 사진 한 장을 캠페인 이미지 네 장으로 만듭니다.
[Multi-Shot Video](/recipes/multi-shot-video): 이야기 하나를 여러 장면으로 나눕니다.
[Marketing Stock Image](/recipes/marketing-stock-image): 브리프를 캠페인 이미지로 만듭니다.
[Ad Localization](/recipes/ad-localization): 같은 광고의 글을 다른 언어로 바꿉니다.
```

## 레시피 작동 방식 {#how-a-recipe-works}

사진이나 프롬프트를 보내면 Runway가 모델을 고르고, 프롬프트를 쓰고, 결과를 합칩니다. 다른 생성과 마찬가지로 [작업 하나](/guides/task-lifecycle)를 받고, 같은 방법으로 출력을 가져옵니다.

## 레시피가 알맞을까? {#is-a-recipe-the-right-choice}

| 원하는 것 | 사용할 것 |
| --- | --- |
| 이 레시피 중 하나가 만드는 결과 | 레시피 |
| 모델과 모든 설정을 직접 정하기 | [모델](/guides/models) |
| 나만의 단계를 호출 한 번으로 실행하기 | [워크플로](/workflows) |
| 모델을 알아서 골라 주는 생성 한 번 | [Model Router](/model-routers) |

## 버전 고르기 {#pick-a-version}

모든 요청에는 `version`을 적습니다. `2026-06` 같은 날짜를 쓰면 직접 바꿀 때까지 레시피가 그대로 유지됩니다. `unsafe-latest`는 새 버전으로 자동으로 넘어가므로 예고 없이 결과가 달라질 수 있습니다. 실제 서비스에서는 날짜를 쓰세요.
