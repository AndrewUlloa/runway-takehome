---
outdated: true
title: Seedream 5.5
summary: Cria e edita imagens, com opção de fundo transparente.
type: model
makes: image
added: 2026-11-12
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `seedream5.5`
Preço: A partir de US$ 0,02 por imagem
Criado por: ByteDance
```

::playground

## O que faz {#what-it-does}

- [Imagens](/guides/image) a partir de um prompt, com ou sem referências.
- Fundo transparente, com `background` definido como `transparent`. Precisa ser PNG.

No prompt, chame as referências de Figure 1, Figure 2 e assim por diante. A API também lista tamanhos em 4K, mas o preço deles não foi publicado.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 4.000 caracteres |
| Imagens de referência | Até 10 |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `1152:864`, `864:1152`, `1424:800`, `800:1424`, `1248:832`, `832:1248`, `1568:672` |
| 1,5K | `1536:1536`, `1792:1344`, `1344:1792`, `2048:1152`, `1152:2048`, `1872:1248`, `1248:1872`, `2352:1008` |
| 2K | `2048:2048`, `2368:1776`, `1776:2368`, `2816:1584`, `1584:2816`, `2496:1664`, `1664:2496`, `3136:1344`, `3264:2448`, `2448:3264`, `3504:2336`, `2336:3504`, `4368:1872` |
| 4K | `2880:2880`, `3840:2160`, `2160:3840` |
| Escolhido para você | `auto_1k`, `auto_1.5k`, `auto_2k`, `auto_4k` |
| Imagens por requisição | 1 a 4 |
| Arquivos | PNG, JPEG |

## Preço {#price}

| | |
| --- | --- |
| 1K e 1,5K | 2 créditos por imagem, ou US$ 0,02 |
| 2K | 4 créditos por imagem, ou US$ 0,04 |
| Cada referência | 0,8 crédito por imagem criada |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | ByteDance. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A ByteDance tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

::sample text-to-image--seedream5.5
