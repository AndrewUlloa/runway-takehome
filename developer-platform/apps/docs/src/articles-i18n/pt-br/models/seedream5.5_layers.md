---
title: Seedream 5.5 Layers
summary: Divida uma imagem de origem em uma imagem base e camadas transparentes editáveis.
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

## Seedream 5.5 Layers {#seedream-5-5-layers}

O Seedream 5.5 Layers (`seedream5.5_layers`) separa uma imagem de origem em uma imagem base e camadas transparentes editáveis, do mesmo jeito que o [Seedream 5 Pro Layers](/models/seedream5_pro_layers). Envie uma imagem para `POST /v1/text_to_image`; `promptText` é opcional e pode descrever quais elementos separar.

`resolution` aceita `auto` (o padrão), `1k`, `1.5k` ou `2k`. `outputFormat` define o formato da imagem base como `png` (o padrão) ou `jpeg`; as camadas separadas são sempre PNG com transparência. `maxImages` define o máximo de imagens que a tarefa pode retornar, contando a imagem base, de 2 a 100 (padrão 30). `optimizePromptMode` não é compatível.

::sample seedream-layers

A tarefa concluída tem os mesmos campos `output` e `layers` do Seedream 5 Pro Layers. Cada imagem retornada é cobrada, então um `maxImages` menor reduz os créditos necessários para iniciar a tarefa. Consulte os [requisitos de imagem de entrada](/assets/inputs#seedream-layers-inputs) e os [preços](/guides/pricing#seedream-5-5-layers).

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
