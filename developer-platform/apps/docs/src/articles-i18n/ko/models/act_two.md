---
outdated: true
title: Act-Two
summary: 동영상 속 사람의 움직임대로 캐릭터를 움직입니다.
type: model
makes: video
added: 2025-07-21
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `act_two`
가격: 초당 $0.05
제작사: Runway
```

::playground

## 하는 일 {#what-it-does}

- 이미지나 동영상 속 캐릭터에 [연기 옮기기](/guides/video#move-a-character-with-your-own-acting).

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 캐릭터 | 이미지 또는 동영상 1개 |
| 연기 | 사람이 나오는 동영상 1개 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |
| 동영상 크기 | 링크 32 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 크기 | `1280:720`, `720:1280`, `960:960`, `1104:832`, `832:1104`, `1584:672` |

## 가격 {#price}

| | |
| --- | --- |
| 모든 크기 | 초당 5크레딧($0.05) |
| 예시 | 10초 동영상에 50크레딧($0.50) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Runway. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

::sample character-performance
