---
outdated: true
title: Muse Image
summary: Imagens de baixo custo, a partir de texto ou referências.
type: model
makes: image
added: 2026-08-26
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `muse_image`
Preço: US$ 0,01 por imagem
Criado por: Meta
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
| Tamanhos | `2352:1008`, `2016:1152`, `1920:1280`, `1792:1344`, `1600:1600`, `1344:1792`, `1280:1920`, `1152:2016` |
| Escolhido para você | `auto` |
| Imagens por requisição | 1 a 10 |
| Arquivos | WebP, PNG, JPEG |

## Preço {#price}

| | |
| --- | --- |
| Qualquer tamanho | 1 crédito por imagem, ou US$ 0,01 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Meta. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

::sample text-to-image--muse_image
