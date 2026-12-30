---
outdated: true
title: Vozes personalizadas
summary: Descreva uma voz ou copie uma de uma gravação e use-a para fala ou em um personagem.
type: guide
updated: 2026-12-30
related:
  - /guides/audio: Tudo o mais que você pode fazer com som
  - /characters/concepts#the-voice: Vozes prontas
  - /policies/usage-rules: Regras de cada modelo
---

## Descreva uma voz {#describe-a-voice}

Diga como a voz deve soar: tom, sotaque, velocidade e humor. Use pelo menos 20 caracteres.

::sample design-voice

```fields
name | string | required | O nome da voz. Até 100 caracteres.
from.type | string | required | `text` para uma voz que você descreve.
from.prompt | string | required | Como ela deve soar.
from.model | string | required | `eleven_ttv_v3`, que é o mais novo, ou `eleven_multilingual_ttv_v2`.
```

## Copie uma voz {#copy-a-voice}

Use uma gravação limpa de uma só pessoa, com pouco ruído e alguma variedade no jeito de falar.

::sample clone-voice

| | |
| --- | --- |
| Duração | De 10 segundos a 5 minutos |
| Um link da web ou um [arquivo enviado](/assets/uploads) | Até 10 MB |
| Um URI de dados | Até 5 MB |

> [!WARNING] Peça permissão antes
> Só copie uma voz quando a pessoa tiver concordado.

## Espere ela ficar pronta {#wait-until-its-ready}

Uma voz nova leva um momento. Verifique até o status ser `READY`.

::sample voice-status

| | |
| --- | --- |
| `PROCESSING` | Ainda sendo criada |
| `READY` | Você pode usá-la. Toque `previewUrl` para ouvir. |
| `FAILED` | Leia `failureReason` e tente de novo |

## Crie fala com ela {#make-speech-with-it}

::sample speech-with-custom-voice

Suas próprias vozes funcionam com `eleven_v4`, `eleven_v4_turbo`, `eleven_v3` e `eleven_multilingual_v2`. A voz e a requisição precisam ser do mesmo projeto.

Duas coisas funcionam de outro jeito. A conversão de fala em fala só aceita vozes prontas. O Seed Audio copia uma voz de uma gravação que você envia em cada requisição, então não usa ID de voz.

## Dê a voz a um personagem {#give-it-to-a-character}

::sample avatar-set-voice

Ou defina a voz ao criar o personagem:

::sample avatar-with-custom-voice

> [!NOTE] Sem câmera nem tela
> Um personagem com voz personalizada não vê a [câmera ou a tela](/characters/screens) da pessoa.

## Veja todas as suas vozes {#see-all-your-voices}

::sample voice-list
