---
outdated: true
title: Gen-4.5
summary: O modelo da própria Runway para vídeos de 2 a 10 segundos, a partir de texto ou imagem.
type: model
makes: video
added: 2026-02-10
updated: 2026-12-30
related:
  - /guides/video: Envie uma requisição e baixe o clipe
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /guides/professional-outputs: ProRes, sequências de imagens e HDR
---

```facts
ID do modelo: `gen4.5`
Preço: US$ 0,12 por segundo
Duração: 2 a 10 segundos
Criado por: Runway
```

::playground

## O que faz {#what-it-does}

- [Texto para vídeo](/guides/video), a partir de um prompt.
- [Imagem para vídeo](/guides/video), com a sua imagem como primeiro quadro.
- [Arquivos para edição](/guides/professional-outputs), incluindo ProRes, sequências de PNG e HDR.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 1.000 caracteres |
| Quadros | Uma imagem, como primeiro quadro |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| A partir de texto | `1280:720`, `720:1280` |
| A partir de uma imagem | `1280:720`, `720:1280`, `1104:832`, `960:960`, `832:1104`, `1584:672` |

## Preço {#price}

| | |
| --- | --- |
| MP4 | 12 créditos por segundo, ou US$ 0,12 |
| ProRes ou PNG | Mais 5 créditos por segundo |
| 10 bits e HDR | Mais 20 créditos por segundo |
| Exemplo | Um MP4 de cinco segundos usa 60 créditos, ou US$ 0,60 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Runway. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-video--gen4.5

### A partir de uma imagem {#from-an-image}

::sample image-to-video--gen4.5
