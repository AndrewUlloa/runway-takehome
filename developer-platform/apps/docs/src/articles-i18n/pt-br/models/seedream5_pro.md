---
outdated: true
title: Seedream 5.0 Pro
summary: Combina várias imagens e segue instruções longas de edição.
type: model
makes: image
added: 2026-07-08
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `seedream5_pro`
Preço: A partir de US$ 0,05 por imagem
Criado por: ByteDance
```

::playground

## O que faz {#what-it-does}

- [Imagens](/guides/image) a partir de um prompt, com ou sem referências.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 4.000 caracteres |
| Imagens de referência | Até 10 |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `1184:896`, `896:1184`, `1376:768`, `768:1376`, `1296:864`, `864:1296` |
| 2K | `2048:2048`, `2304:1728`, `1728:2304`, `2720:1530`, `1530:2720`, `2496:1664`, `1664:2496` |
| Escolhido para você | `auto_1k`, `auto_2k` |
| Imagens por requisição | 1 a 4 |
| Arquivos | PNG, JPEG |

## Preço {#price}

| | |
| --- | --- |
| 1K | 5 créditos por imagem, ou US$ 0,05 |
| 2K | 9 créditos por imagem, ou US$ 0,09 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | ByteDance. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A ByteDance tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

::sample text-to-image--seedream5_pro
