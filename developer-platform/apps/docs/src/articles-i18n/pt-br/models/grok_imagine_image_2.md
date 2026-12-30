---
outdated: true
title: Grok Imagine Image 2
summary: Cria e edita imagens em muitos formatos.
type: model
makes: image
added: 2026-08-11
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `grok_imagine_image_2`
Preço: A partir de US$ 0,04 por imagem
Criado por: xAI
```

::playground

## O que faz {#what-it-does}

- [Imagens](/guides/image) a partir de um prompt, com ou sem referências.

A qualidade é `medium` se você não mudar.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 2.500 caracteres |
| Imagens de referência | Até 3 |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `1280:720`, `720:1280`, `1152:864`, `864:1152`, `1248:832`, `832:1248`, `1248:576`, `576:1248`, `1280:576`, `576:1280`, `1408:704`, `704:1408` |
| 2K | `2048:2048`, `2816:1584`, `1584:2816`, `2368:1776`, `1776:2368`, `2496:1664`, `1664:2496`, `2912:1344`, `1344:2912`, `3200:1440`, `1440:3200`, `2912:1456`, `1456:2912` |
| Escolhido para você | `auto_1k`, `auto_2k` |
| Imagens por requisição | 1 a 4 |

## Preço {#price}

| | |
| --- | --- |
| Qualidade baixa | 4 créditos por imagem, ou 6 em 2K |
| Média | 6 créditos por imagem, ou 8 em 2K |
| Cada referência | 1 crédito |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | xAI. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

::sample text-to-image--grok_imagine_image_2
