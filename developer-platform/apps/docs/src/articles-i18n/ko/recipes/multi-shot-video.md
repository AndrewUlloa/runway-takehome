---
outdated: true
title: Multi-Shot Video
summary: 이야기나 직접 쓴 장면 목록으로 장면이 바뀌는 동영상 하나를 만드세요.
type: recipe
updated: 2026-12-30
related:
  - /guides/video: 한 장면으로 동영상 만들기
  - /recipes/product-ad: 제품 사진으로 광고 만들기
  - /workflows: 더 긴 파이프라인 만들기
---

```facts
비용: 초당 $0.13 또는 $0.17
결과물: 동영상 한 개
보낼 것: 이야기 또는 장면 목록
버전: `2026-06`
```

::playground

## 받게 되는 결과 {#what-you-get}

여러 장면으로 된 5초, 10초 또는 15초 동영상입니다. 누가 장면을 짤지는 `mode`로 정합니다.

| | |
| --- | --- |
| `auto` | 이야기를 쓰면 레시피가 장면으로 나눕니다. |
| `custom` | 장면을 3~5개 씁니다. 레시피가 각각을 다듬고 순서는 그대로 둡니다. |

## 입력 선택하기 {#choose-your-inputs}

```fields
mode | string | required | `auto` 또는 `custom`.
version | string | required | `2026-06` 또는 `unsafe-latest`.
prompt | string | optional | 이야기. 최대 2,500자. `auto`에 필요합니다.
shots | array | optional | 장면 3~5개. `custom`에 필요합니다. 각 장면에는 3~512자의 `prompt`와 `duration`이 있습니다.
firstFrame | object | optional | 동영상을 시작할 이미지.
ratio | string | optional | 720p: `1280:720`, `720:1280`, `960:960`. 1080p: `1920:1080`, `1080:1920`, `1440:1440`. 비워 두면 `1280:720`입니다.
duration | integer | optional | `5`, `10` 또는 `15`초. 비워 두면 10초입니다.
audio | boolean | optional | 소리를 추가합니다. 비워 두면 켜집니다.
```

## 이야기로 실행하기 {#run-it-from-a-story}

::sample multi-shot-video

## 직접 쓴 장면으로 실행하기 {#run-it-from-your-own-shots}

장면 길이의 합은 `duration`과 같아야 합니다.

::sample multi-shot-custom

## 더 나은 결과 얻기 {#get-a-better-result}

- 장면마다 한 가지 내용만 담으세요.
- 장면이 서로 어울리도록 제품이나 스타일을 모든 장면에서 같은 말로 설명하세요.

## 비용 {#what-it-costs}

| 크기 | 1초당 | 10초 |
| --- | --- | --- |
| 720p | 13크레딧 | 130크레딧($1.30) |
| 1080p | 17크레딧 | 170크레딧($1.70) |
