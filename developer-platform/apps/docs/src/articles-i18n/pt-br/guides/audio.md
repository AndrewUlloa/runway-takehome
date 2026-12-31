---
title: Crie fala, música e som
summary: Transforme um roteiro em fala, uma descrição em música ou um clipe mudo em um com som.
type: guide
updated: 2026-12-30
related:
  - /characters/custom-voice: Use uma voz sua
  - /guides/pricing: Preços por caractere, segundo ou música
  - /assets/inputs: Formatos de áudio que funcionam
---

## Leia um roteiro em voz alta {#read-a-script-aloud}

Escolha uma voz pelo `presetId`. Com os modelos Eleven v3 e v4, você pode incluir indicações entre colchetes, como `[laughs]` ou `[whispers]`.

::sample text-to-speech

Você também pode usar uma [voz que criou ou clonou](/characters/custom-voice).

## Crie música {#make-music}

Descreva a faixa e defina a duração em segundos. Defina `instrumental` como `true` para deixar os vocais de fora.

::sample text-to-music

## Crie um efeito sonoro {#make-a-sound-effect}

::sample sound-effect

`loop` faz o fim emendar no começo.

## Adicione som a um vídeo {#add-sound-to-a-video}

O Mirelo assiste ao seu clipe e cria um som que combina. Você recebe só o áudio, não um novo vídeo.

::sample video-to-audio

## Troque uma voz {#change-a-voice}

Mantenha as palavras e a emoção, e troque a voz.

::sample speech-to-speech

Também funciona com o som de um vídeo.

::sample speech-to-speech-video

## Traduza uma fala {#translate-speech}

Defina o idioma em `targetLang`.

::sample voice-dubbing

## Remova o ruído de fundo {#remove-background-noise}

::sample voice-isolation

## Separe as partes de uma gravação {#pull-a-recording-apart}

Descreva o que mudar ou extrair. Os SDKs oficiais ainda não têm um método para isso, então os exemplos enviam a requisição direto.

::sample audio-to-audio
