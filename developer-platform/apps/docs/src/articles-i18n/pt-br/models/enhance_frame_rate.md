---
outdated: true
title: Enhance Frame Rate
summary: Muda quantos quadros por segundo um vídeo tem.
type: model
makes: upscale
added: 2026-09-17
updated: 2026-12-30
related:
  - /guides/upscale-hdr: Envie um arquivo e receba um melhor
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `enhance_frame_rate`
Preço: US$ 0,01 por 2 segundos
Criado por: Runway
```

::playground

## O que faz {#what-it-does}

- [Converte um vídeo](/guides/upscale-hdr).

O vídeo pode ter 5 minutos.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Vídeo | Só 1 |
| Tamanho do vídeo | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Saída {#output}

| | |
| --- | --- |
| Quadros por segundo | `23_98`, `24`, `25`, `29_97`, `30`, `48`, `50`, `59_94`, `60`, `120` |

## Preço {#price}

| | |
| --- | --- |
| Qualquer taxa | 1 crédito por 2 segundos |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Runway. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

::sample video-upscale--enhance_frame_rate
