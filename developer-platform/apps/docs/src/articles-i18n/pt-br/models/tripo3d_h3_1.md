---
outdated: true
title: Tripo H3.1
summary: Objetos 3D a partir de texto ou de até 4 vistas.
type: model
makes: 3d
updated: 2026-12-30
related:
  - /guides/3d: Envie uma requisição e baixe o objeto
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `tripo3d_h3_1`
Preço: A partir de US$ 0,10 por objeto
Criado por: Tripo
```

::playground

## O que faz {#what-it-does}

- [Texto para 3D](/guides/3d).
- [Imagens para 3D](/guides/3d).

As texturas ficam ativadas, a menos que você defina `texture` e `pbr` como `false`. Com várias imagens, nomeie cada vista em `type`.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 1.024 caracteres |
| Imagens | Até 4. Precisa de pelo menos uma. |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Saída {#output}

| | |
| --- | --- |
| Número de faces | 1.000 a 2.000.000 |
| Arquivo | GLB |

## Preço {#price}

| | |
| --- | --- |
| A partir de texto | 10 créditos por objeto, ou US$ 0,10 |
| A partir de imagens | 20 créditos por objeto, ou US$ 0,20 |
| Texturas | Mais 10 créditos, ou 20 para as detalhadas |
| Forma detalhada | Mais 20 créditos |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Tripo. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | Nenhuma regra extra publicada |

## Teste no código {#try-it-in-code}

### A partir de texto {#from-text}

::sample text-to-mesh--tripo3d_h3_1

### A partir de imagens {#from-images}

::sample image-to-mesh--tripo3d_h3_1
