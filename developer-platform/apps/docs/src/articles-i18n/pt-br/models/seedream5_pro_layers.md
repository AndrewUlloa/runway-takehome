---
title: Seedream 5 Pro Layers
summary: Divida uma imagem de origem em uma imagem base e camadas transparentes editáveis.
type: model
makes: image
added: 2026-11-10
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `seedream5_pro_layers`
Preço: A partir de US$ 0,03 por imagem
Criado por: ByteDance
```

::playground

## Seedream 5 Pro Layers {#seedream-5-pro-layers}

O Seedream 5 Pro Layers (`seedream5_pro_layers`) separa uma imagem de origem em uma imagem base e camadas transparentes editáveis. Envie uma imagem para `POST /v1/text_to_image`; `promptText` é opcional e pode descrever como dividir a imagem. O prompt padrão pede ao modelo que divida a imagem automaticamente.

`resolution` aceita `auto` (o padrão), `1k`, `1.5k` ou `2k`. `optimizePromptMode` aceita `standard` (o padrão) ou `fast`. `outputFormat` define o formato da imagem base como `png` (o padrão) ou `jpeg`; as camadas separadas são sempre PNG com transparência. A requisição retorna uma decomposição, seja qual for a resolução.

::sample seedream-pro-layers

Quando a tarefa é concluída, `output` contém as URLs das imagens e `layers` descreve as camadas separadas. O `uri` de cada camada corresponde à URL de saída no mesmo índice. Os detalhes podem incluir `name`, `zIndex` (ordem de empilhamento) e `boundingBox` em coordenadas absolutas e normalizadas. Consulte os [requisitos de imagem de entrada](/assets/inputs#seedream-layers-inputs) e os [preços](/guides/pricing#seedream-5-pro-layers).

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
| 1K e 1,5K | 3 créditos por camada |
| 2K e automático | 5 créditos por camada |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | ByteDance. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A ByteDance tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

::sample text-to-image--seedream5_pro_layers
