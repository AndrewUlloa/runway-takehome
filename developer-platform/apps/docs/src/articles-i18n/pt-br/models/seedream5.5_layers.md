---
outdated: true
title: Seedream 5.5 Layers
summary: Separa uma imagem em um fundo e até 99 camadas.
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
ID do modelo: `seedream5.5_layers`
Preço: A partir de US$ 0,02 por imagem
Criado por: ByteDance
```

::playground

## O que faz {#what-it-does}

- Separa uma imagem em [camadas](/guides/image).

O fundo conta como uma camada. A Runway reserva créditos para `maxImages`, que vale 30 se você não mudar, e devolve o que você não usar.

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 4.000 caracteres. É opcional. |
| Imagens | Uma, obrigatória |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Tamanhos de saída {#output-sizes}

| | |
| --- | --- |
| Resolução | `auto`, `1k`, `1.5k`, `2k` |
| Arquivos | PNG, JPEG |

## Preço {#price}

| | |
| --- | --- |
| 1K e 1,5K | 2 créditos por camada |
| 2K e automático | 4 créditos por camada |
| Sua imagem | 0,8 crédito |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | ByteDance. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A ByteDance tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

::sample text-to-image--seedream5.5_layers
