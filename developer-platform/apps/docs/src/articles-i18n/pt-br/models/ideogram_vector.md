---
outdated: true
title: Ideogram Vector
summary: Desenhos em SVG a partir de texto ou de uma imagem.
type: model
makes: image
added: 2026-10-28
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `ideogram_vector`
Preço: A partir de US$ 0,11 por SVG
Criado por: Ideogram
```

::playground

## O que faz {#what-it-does}

- [Imagens](/guides/image) a partir de um prompt, com ou sem referências.
- Transforma uma imagem em SVG.

Cada requisição cria um SVG.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 9.500 caracteres |
| Imagens de referência | Até 5 |
| Imagem | Só 1 |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Saída {#output}

| | |
| --- | --- |
| Escolhido para você | `auto` |

## Preço {#price}

| | |
| --- | --- |
| Qualidade baixa | 14 créditos |
| Média | 17 créditos |
| Alta | 22 créditos, ou 35 com referências |
| A partir de uma imagem | 11 créditos |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Ideogram. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### Com um prompt {#with-a-prompt}

::sample text-to-image--ideogram_vector

### A partir de uma imagem {#from-an-image}

::sample image-to-vector
