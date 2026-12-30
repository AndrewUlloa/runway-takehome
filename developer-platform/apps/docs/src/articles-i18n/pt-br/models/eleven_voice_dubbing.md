---
outdated: true
title: ElevenLabs Voice Dubbing
summary: Dubla a fala para um de 29 idiomas.
type: model
makes: audio
added: 2025-10-16
updated: 2026-12-30
related:
  - /guides/audio: Envie uma requisição e baixe o som
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `eleven_voice_dubbing`
Preço: US$ 0,01 por 2 segundos
Criado por: ElevenLabs
```

::playground

## O que faz {#what-it-does}

- [Dubla uma gravação](/guides/audio).
- Mantém a voz de cada pessoa, a menos que você defina `disableVoiceCloning` como `true`.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Áudio | Um arquivo |
| Tamanho do áudio | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Preço {#price}

| | |
| --- | --- |
| Áudio | 1 crédito por 2 segundos |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | ElevenLabs. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A ElevenLabs tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

::sample voice-dubbing
