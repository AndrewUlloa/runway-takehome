---
outdated: true
title: ACE Music v1
summary: Músicas de até 6 minutos a partir de uma descrição.
type: model
makes: audio
added: 2026-12-16
updated: 2026-12-30
related:
  - /guides/audio: Envie uma requisição e baixe o som
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `ace_music_v1`
Preço: US$ 0,12 por música
Criado por: ACE Music
```

::playground

## O que faz {#what-it-does}

- [Música](/guides/audio) a partir de uma descrição.
- Sua própria letra, ou a do modelo.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 2.000 caracteres |
| Letra | Até 5.000 caracteres |

## Saída {#output}

| | |
| --- | --- |
| Duração | 30 a 360 segundos |
| Arquivos | MP3, WAV, FLAC |

## Preço {#price}

| | |
| --- | --- |
| Qualquer duração | 12 créditos por música |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | ACE Music. A [Política de Uso](/policies/usage-rules) se aplica. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

::sample text-to-music--ace_music_v1
