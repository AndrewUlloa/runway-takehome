---
outdated: true
title: Muse Video 2
summary: Vídeo em 720p com som, de 4 a 30 segundos.
type: model
makes: video
added: 2026-12-16
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `muse_video_2`
Preço: US$ 0,08 por segundo
Duração: 4 a 30 segundos
Criado por: Meta
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- Som em todos os vídeos. Não dá para desativar.

No prompt, chame as referências de `@Image1`, `@Video1` e `@Audio1`, na ordem em que você as envia. Você também pode dar um `tag` a uma imagem e usá-lo.

Cada vídeo de referência dura pelo menos 4 segundos, e juntos duram no máximo 30 segundos. As imagens têm de 32 a 5.000 pixels em cada lado.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 32.000 caracteres |
| Imagens de referência | Até 20 |
| Vídeos de referência | Até 5 |
| Áudio de referência | Até 5 clipes |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |
| Tamanho do vídeo e do áudio | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Tamanhos | `1680:720`, `1280:720`, `960:720`, `720:720`, `720:960`, `720:1280` |

## Preço {#price}

| | |
| --- | --- |
| 720p | 8 créditos por segundo, ou US$ 0,08 |
| Referências | Sem custo extra |
| Exemplo | Um vídeo de dez segundos usa 80 créditos, ou US$ 0,80 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Meta. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

::sample text-to-video--muse_video_2
