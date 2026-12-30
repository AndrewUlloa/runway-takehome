---
outdated: true
title: Aleph 2.0
summary: Muda um vídeo que você já tem, a partir de um prompt.
type: model
makes: video
added: 2026-06-02
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /guides/professional-outputs: ProRes, sequências de imagens e HDR
---

```facts
ID do modelo: `aleph2`
Preço: US$ 0,28 por segundo
Duração: A mesma do seu vídeo
Criado por: Runway
```

::playground

## O que faz {#what-it-does}

- [Muda um vídeo](/guides/video#edit-a-video-you-have) a partir de um prompt ou de até 5 quadros que você mesmo editou.
- [Arquivos para edição](/guides/professional-outputs), incluindo ProRes, sequências de PNG e HDR.

O resultado mantém a duração e o tamanho do seu vídeo, até 1080p. Seu vídeo pode ter de 2 a 30 segundos, com 30 quadros por segundo ou menos.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 1.000 caracteres. É opcional. |
| Tamanho do vídeo | 32 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Tamanho | O tamanho do seu vídeo, até 1080p |
| Formato | Mude com `targetAspectRatio` |

## Preço {#price}

| | |
| --- | --- |
| MP4 | 28 créditos por segundo, ou US$ 0,28 |
| Mínimo a pagar | 56 créditos, ou US$ 0,56 |
| ProRes ou PNG | Mais 5 créditos por segundo |
| 10 bits e HDR | Mais 20 créditos por segundo, ou 40 acima de 4 megapixels |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Runway. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

::sample video-to-video--aleph2
