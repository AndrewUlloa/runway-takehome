---
title: 음성, 음악, 소리 만들기
summary: 대본을 음성으로, 설명을 음악으로, 소리 없는 클립을 소리 있는 클립으로 바꾸세요.
type: guide
updated: 2026-12-30
related:
  - /characters/custom-voice: 나만의 목소리 사용하기
  - /guides/pricing: 글자, 초, 곡별 요금
  - /assets/inputs: 작동하는 오디오 형식
---

## 대본 읽어 주기 {#read-a-script-aloud}

`presetId`로 목소리를 고르세요. Eleven v3와 v4 모델에서는 `[laughs]`나 `[whispers]` 같은 지시를 대괄호로 넣을 수 있습니다.

::sample text-to-speech

[직접 디자인하거나 복제한 목소리](/characters/custom-voice)도 쓸 수 있습니다.

## 음악 만들기 {#make-music}

곡을 설명하고 길이를 초 단위로 정하세요. `instrumental`을 `true`로 설정하면 보컬이 빠집니다.

::sample text-to-music

## 효과음 만들기 {#make-a-sound-effect}

::sample sound-effect

`loop`를 쓰면 끝이 처음으로 자연스럽게 이어집니다.

## 동영상에 소리 추가하기 {#add-sound-to-a-video}

Mirelo가 클립을 보고 어울리는 소리를 만듭니다. 새 동영상이 아니라 오디오만 받습니다.

::sample video-to-audio

## 목소리 바꾸기 {#change-a-voice}

말과 감정은 그대로 두고 목소리만 바꿉니다.

::sample speech-to-speech

동영상의 소리에도 작동합니다.

::sample speech-to-speech-video

## 음성 번역하기 {#translate-speech}

언어는 `targetLang`으로 지정하세요.

::sample voice-dubbing

## 배경 소음 제거하기 {#remove-background-noise}

::sample voice-isolation

## 녹음에서 소리 분리하기 {#pull-a-recording-apart}

바꾸거나 추출할 내용을 설명하세요. 공식 SDK에는 아직 이 메서드가 없어 샘플은 요청을 직접 보냅니다.

::sample audio-to-audio
