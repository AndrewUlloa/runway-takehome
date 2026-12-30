---
outdated: true
title: ACE Music v1
summary: 설명만으로 최대 6분 길이의 노래를 만듭니다.
type: model
makes: audio
added: 2026-12-16
updated: 2026-12-30
related:
  - /guides/audio: 요청을 보내고 소리 받기
  - /guides/choose-a-model: 가격, 길이, 입력 비교하기
  - /assets/inputs: 사용할 수 있는 형식과 크기
---

```facts
모델 ID: `ace_music_v1`
가격: 곡당 $0.12
제작사: ACE Music
```

::playground

## 하는 일 {#what-it-does}

- 설명으로 [음악](/guides/audio) 만들기.
- 직접 쓴 가사 또는 모델이 쓴 가사.

## 입력 한도 {#input-limits}

| | |
| --- | --- |
| 프롬프트 | 최대 2,000자 |
| 가사 | 최대 5,000자 |

## 출력 {#output}

| | |
| --- | --- |
| 길이 | 30~360초 |
| 파일 | MP3, WAV, FLAC |

## 가격 {#price}

| | |
| --- | --- |
| 모든 길이 | 곡당 12크레딧 |

## 사용 규칙 {#usage-rules}

| | |
| --- | --- |
| 제공업체 | ACE Music. [사용 정책](/policies/usage-rules)이 적용됩니다. |
| 추가 약관 | 공개된 추가 규칙 없음 |

## 코드로 사용해 보기 {#try-it-in-code}

::sample text-to-music--ace_music_v1
