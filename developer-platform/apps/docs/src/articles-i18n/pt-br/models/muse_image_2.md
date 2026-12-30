---
outdated: true
title: Muse Image 2
summary: Cria e edita imagens, com até 10 referências.
type: model
makes: image
added: 2026-12-16
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `muse_image_2`
Preço: US$ 0,01 por imagem
Criado por: Meta
```

::playground

## O que faz {#what-it-does}

- [Imagens](/guides/image) a partir de um prompt, com ou sem referências.

Dê a uma imagem um `tag` de 3 a 16 letras, dígitos ou sublinhados e escreva `@tag` no prompt. Cada imagem tem no máximo 5.000 pixels em cada lado.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 32.000 caracteres |
| Imagens de referência | Até 10 |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Tamanhos | `2464:1056`, `2048:1152`, `1920:1280`, `1792:1344`, `1760:1408`, `1600:1600`, `1408:1760`, `1344:1792`, `1280:1920`, `1152:2048`, `1056:2464` |
| Escolhido para você | `auto` |
| Imagens por requisição | 1 a 10 |
| Arquivos | WebP, PNG, JPEG |

## Preço {#price}

| | |
| --- | --- |
| Qualquer tamanho | 1 crédito por imagem, ou US$ 0,01 |
| Referências | Sem custo extra |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Meta. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

::sample text-to-image--muse_image_2
