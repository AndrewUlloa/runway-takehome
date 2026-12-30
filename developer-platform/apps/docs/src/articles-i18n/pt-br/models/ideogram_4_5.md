---
outdated: true
title: Ideogram 4.5
summary: Imagens com letras nítidas e edições cuidadosas.
type: model
makes: image
added: 2026-10-12
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `ideogram_4_5`
Preço: A partir de US$ 0,01 por imagem
Criado por: Ideogram
```

::playground

## O que faz {#what-it-does}

- [Imagens](/guides/image) a partir de um prompt, com ou sem referências.
- Mude uma parte da imagem com uma máscara, ou um pequeno detalhe com `preciseEdit`.

A qualidade é `medium` quando você envia referências e `high` quando não envia. `very_low` precisa de referências.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 10.000 caracteres |
| Imagens de referência | Até 5 |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `1280:720`, `720:1280`, `1152:864`, `864:1152`, `1248:832`, `832:1248`, `1120:896`, `896:1120`, `1440:720`, `720:1440`, `1024:576`, `576:1024`, `1408:704`, `704:1408` |
| 2K | `2048:2048`, `2560:1440`, `1440:2560`, `2304:1728`, `1728:2304`, `2496:1664`, `1664:2496`, `2240:1792`, `1792:2240`, `2880:1440`, `1440:2880` |
| Escolhido para você | `auto` |
| Imagens por requisição | 1 a 8 |

## Preço {#price}

| | |
| --- | --- |
| Qualidade muito baixa | 1 crédito por imagem, ou US$ 0,01 |
| Baixa | 4 créditos por imagem, ou US$ 0,04 |
| Média | 8 créditos por imagem, ou US$ 0,08 |
| Alta | 25 créditos por imagem, ou US$ 0,25 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Ideogram. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

::sample text-to-image--ideogram_4_5
