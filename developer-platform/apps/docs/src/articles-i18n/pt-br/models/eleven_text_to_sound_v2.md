---
outdated: true
title: ElevenLabs Sound Effects
summary: Efeitos sonoros a partir de texto, de até 30 segundos.
type: model
makes: audio
added: 2025-10-09
updated: 2026-12-30
related:
  - /guides/audio: Envie uma requisição e baixe o som
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `eleven_text_to_sound_v2`
Preço: A partir de US$ 0,01 por segundo
Criado por: ElevenLabs
```

::playground

## O que faz {#what-it-does}

- [Efeitos sonoros](/guides/audio) a partir de uma descrição.
- Um som que se repete sem pausa, com `loop` definido como `true`.

Sem `duration`, a Runway reserva 30 créditos e devolve o que você não usar.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 3.000 caracteres |

## Saída {#output}

| | |
| --- | --- |
| Duração | 0,5 a 30 segundos |

## Preço {#price}

| | |
| --- | --- |
| Som | 1 crédito por segundo, ou US$ 0,01 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | ElevenLabs. A [Política de Uso](/policies/usage-rules) se aplica. |
| Termos extras | A ElevenLabs tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

::sample sound-effect--eleven_text_to_sound_v2
