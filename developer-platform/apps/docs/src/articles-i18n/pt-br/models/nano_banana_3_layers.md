---
title: Nano Banana 3 Layers
summary: Divide uma imagem de origem em camadas PNG transparentes e editáveis.
type: model
makes: image
updated: 2026-12-30
related:
  - /guides/image: Envie uma requisição e baixe a imagem
  - /guides/choose-a-model: Compare preço, duração e entradas
  - /assets/inputs: Formatos e tamanhos aceitos
---

```facts
ID do modelo: `nano_banana_3_layers`
Preço: US$ 0,24 por imagem
Criado por: Google
```

::playground

## Nano Banana 3 Layers {#nano-banana-3-layers}

O Nano Banana 3 Layers (`nano_banana_3_layers`) divide uma imagem de origem em camadas PNG transparentes e editáveis. Envie uma imagem para `POST /v1/text_to_image`; `promptText` é opcional e pode descrever quais elementos separar. Sem ele, o modelo escolhe as camadas.

::sample nano-banana-layers

Quando a tarefa é concluída, `output` contém uma URL por camada e `layers` descreve cada camada, com sua `boundingBox` na imagem de origem em coordenadas absolutas e normalizadas. O `uri` de cada camada corresponde à URL de saída no mesmo índice. Consulte os [preços](/guides/pricing#image-generation-pricing).

## Limites de entrada {#input-limits}

| | |
| --- | --- |
| Prompt | Até 45.000 caracteres. É opcional. |
| Imagens | Uma, obrigatória |
| Tamanho da imagem | 16 MB por link, 200 MB por upload, 5 MB como data URI |

## Preço {#price}

| | |
| --- | --- |
| Qualquer imagem | 24 créditos, qualquer que seja o número de camadas |

## Regras de uso {#usage-rules}

| | |
| --- | --- |
| Provedor | Google. A [Política de Uso](/policies/usage-rules) se aplica. |
| Pessoas reais | Peça permissão antes de enviar o rosto ou a voz de alguém. |
| Termos extras | A Google tem [regras próprias](/policies/usage-rules#rules-from-the-models-maker). Confira se elas valem para você. |

## Teste no código {#try-it-in-code}

::sample text-to-image--nano_banana_3_layers
