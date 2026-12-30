---
outdated: true
title: FIBO 1.5
summary: Imagens de um modelo treinado só com obras licenciadas.
type: model
makes: image
added: 2026-10-08
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `bria_fibo_1_5`
Preço: A partir de US$ 0,05 por imagem
Criado por: Bria
```

::playground

## O que faz {#what-it-does}

- [Imagens](/guides/image) a partir de um prompt, com ou sem referências.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 10.000 caracteres |
| Imagens de referência | Só 1 |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| 1K | `1024:1024`, `768:1152`, `1152:768`, `768:1024`, `1024:768`, `768:960`, `960:768`, `576:1024`, `1024:576` |
| 1,5K | `1536:2048`, `2048:1536`, `1536:1920`, `1920:1536`, `1152:2048`, `2048:1152` |
| 2K | `2048:2048`, `1536:2304`, `2304:1536` |
| Arquivos | PNG, JPEG |

## Preço {#price}

| | |
| --- | --- |
| 1 megapixel | 5 créditos por imagem, ou US$ 0,05 |
| 4 megapixels | 10 créditos por imagem, ou US$ 0,10 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Bria. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

::sample text-to-image--bria_fibo_1_5
