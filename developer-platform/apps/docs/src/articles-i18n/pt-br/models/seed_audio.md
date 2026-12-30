---
outdated: true
title: Seed Audio 1.0
summary: Fala, efeitos sonoros e cenas inteiras a partir de texto.
type: model
makes: audio
added: 2026-06-30
updated: 2026-12-30
related:
  - /guides/audio: Envie uma requisição e baixe o som
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `seed_audio`
Preço: US$ 0,0025 por segundo
Criado por: ByteDance
```

::playground

## O que faz {#what-it-does}

- [Fala](/guides/audio) a partir de um roteiro.
- [Efeitos sonoros](/guides/audio) a partir de uma descrição.
- Fala com uma voz da sua própria gravação. [Peça permissão](/policies/usage-rules) antes.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 2.048 caracteres |
| Áudio de referência | Até 3 clipes |
| Tamanho do áudio | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Saída {#output}

| | |
| --- | --- |
| Arquivos | WAV, MP3, `ogg_opus` |
| Taxa de amostragem | 8.000 a 48.000 Hz |

## Preço {#price}

| | |
| --- | --- |
| Áudio | 0,25 crédito por segundo, ou US$ 0,0025 |
| Mínimo a pagar | 5 créditos |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | ByteDance. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A ByteDance tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

### Fala {#speech}

::sample text-to-speech--seed_audio

### Efeitos sonoros {#sound-effects}

::sample sound-effect--seed_audio
