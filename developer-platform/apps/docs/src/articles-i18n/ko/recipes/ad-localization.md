---
outdated: true
title: Ad Localization
summary: 이미지 광고의 디자인은 그대로 두고 글만 다른 언어로 바꾸세요.
type: recipe
updated: 2026-12-30
related:
  - /recipes/reference-media: 광고 준비하기
  - /recipes/marketing-stock-image: 새 이미지 만들기
  - /guides/image: 프롬프트로 이미지 편집하기
---

```facts
비용: $0.21
결과물: 이미지 한 장
보낼 것: 이미지 광고 한 장
버전: `2026-06`
```

::playground

## 받게 되는 결과 {#what-you-get}

글만 새 언어로 바뀐 같은 광고입니다. 사진과 레이아웃은 그대로입니다.

> [!WARNING] 글 확인하기
> 게시하기 전에 그 언어를 읽는 사람에게 글을 확인받으세요. 가격과 법적 문구는 특히 중요합니다.

## 입력 선택하기 {#choose-your-inputs}

```fields
referenceImage | object | required | 번역할 광고.
targetLanguage | string | required | `ja`, `es`, `fr`, `de`, `ko`, `pt`, `ar`, `zh`, `zh-Hant` 같은 언어 코드. "Japanese"가 아니라 `ja`라고 쓰세요.
version | string | required | `2026-06` 또는 `unsafe-latest`.
```

## 실행하기 {#run-it}

::sample ad-localization

여러 언어로 만들려면 언어마다 요청을 하나씩 보내세요. [동시에 실행](/guides/limits)할 수 있습니다.

## 더 나은 결과 얻기 {#get-a-better-result}

- 가지고 있는 가장 큰 버전의, 글이 잘 읽히는 광고를 쓰세요.
- 장식이 많은 글자보다 대비가 뚜렷한 단순한 글자가 더 잘됩니다.

## 비용 {#what-it-costs}

언어마다 이미지 한 장이며 21크레딧($0.21)입니다.
