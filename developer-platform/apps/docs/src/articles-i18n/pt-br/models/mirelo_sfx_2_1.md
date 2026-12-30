---
outdated: true
title: Mirelo SFX 2.1
summary: Efeitos sonoros a partir de texto ou combinados com um vídeo.
type: model
makes: audio
added: 2026-12-15
updated: 2026-12-30
related:
  - /guides/audio: Envie uma requisição e baixe o som
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `mirelo_sfx_2_1`
Preço: US$ 0,02 por segundo
Criado por: Mirelo
```

::playground

## O que faz {#what-it-does}

- [Efeitos sonoros](/guides/audio) a partir de uma descrição.
- Som que combina com um vídeo que você envia.
- Até 4 versões de uma vez, com `numVariants`.

A partir de um vídeo, você recebe só o som. O vídeo pode ter 10 minutos, e `duration` não pode ser maior que ele.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 2.000 caracteres |
| Vídeo | Só 1 |
| Tamanho do vídeo | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Saída {#output}

| | |
| --- | --- |
| Duração | 0,1 a 600 segundos |
| Arquivos | MP3, WAV |

## Preço {#price}

| | |
| --- | --- |
| Som | 2 créditos por segundo para cada versão |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Mirelo. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### Efeitos sonoros {#sound-effects}

::sample sound-effect--mirelo_sfx_2_1

### Combine com um vídeo {#match-a-video}

::sample video-to-audio--mirelo_sfx_2_1
