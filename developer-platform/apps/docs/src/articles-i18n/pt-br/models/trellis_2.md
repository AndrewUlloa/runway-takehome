---
outdated: true
title: Trellis 2
summary: Transforma uma imagem em um objeto 3D com textura.
type: model
makes: 3d
updated: 2026-12-30
related:
  - /guides/3d: Envie uma requisição e baixe o objeto
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `trellis_2`
Preço: A partir de US$ 0,25 por objeto
Criado por: Microsoft
```

::playground

## O que faz {#what-it-does}

- [Imagens para 3D](/guides/3d).

O detalhe é `resolution`, que vale 1024 se você não mudar. A imagem tem no máximo 4.096 pixels em cada lado.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Imagem | Só 1 |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Saída {#output}

| | |
| --- | --- |
| Resolução | `512`, `1024`, `1536` |
| Tamanho da textura | `1024`, `2048`, `4096` |
| Número de faces | 5.000 a 2.000.000 |
| Arquivo | GLB |

## Preço {#price}

| | |
| --- | --- |
| Detalhe 512 | 25 créditos por objeto, ou US$ 0,25 |
| Detalhe 1024 | 30 créditos por objeto, ou US$ 0,30 |
| Detalhe 1536 | 35 créditos por objeto, ou US$ 0,35 |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Microsoft. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

::sample image-to-mesh--trellis_2

## Escolha o nível de detalhe {#choose-the-detail}

::sample trellis-mesh
