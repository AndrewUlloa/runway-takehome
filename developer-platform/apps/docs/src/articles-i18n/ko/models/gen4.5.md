---
outdated: true
title: Gen-4.5
summary: Runway가 직접 만든 모델입니다. 텍스트나 이미지로 2~10초 동영상을 만듭니다.
type: model
makes: video
added: 2026-02-10
updated: 2026-12-30
related:
  - /guides/video: 요청을 보내고 클립 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /guides/professional-outputs: ProRes, 이미지 시퀀스, HDR
---

```facts
모델 ID: `gen4.5`
가격: 초당 $0.12
길이: 2~10초
제작사: Runway
```

::playground

## 하는 일 {#what-it-does}

- 프롬프트로 [텍스트에서 동영상 만들기](/guides/video).
- [이미지로 동영상 만들기](/guides/video). 이미지를 첫 프레임으로 씁니다.
- ProRes, PNG 시퀀스, HDR을 포함한 [편집용 파일](/guides/professional-outputs).

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 1,000자 |
| 프레임 | 이미지 1장, 첫 프레임으로 사용 |
| 이미지 크기 | 링크 16 MB, 업로드 200 MB, 데이터 URI 5 MB |

## 출력 크기 {#output-sizes}

| | |
| --- | --- |
| 텍스트에서 | `1280:720`, `720:1280` |
| 이미지에서 | `1280:720`, `720:1280`, `1104:832`, `960:960`, `832:1104`, `1584:672` |

## 가격 {#price}

| | |
| --- | --- |
| MP4 | 초당 12크레딧($0.12) |
| ProRes 또는 PNG | 초당 5크레딧 추가 |
| 10비트 및 HDR | 초당 20크레딧 추가 |
| 예시 | 5초 MP4에 60크레딧($0.60) |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | Runway. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 실제 인물 | 다른 사람의 얼굴이나 목소리를 업로드하기 전에 허락을 받으세요. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

### 텍스트에서 {#from-text}

::sample text-to-video--gen4.5

### 이미지에서 {#from-an-image}

::sample image-to-video--gen4.5
