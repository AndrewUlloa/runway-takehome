---
outdated: true
title: Nano Banana 3 Layers
summary: Separa uma imagem em camadas transparentes que você pode editar.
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

## O que faz {#what-it-does}

- Separa uma imagem em [camadas](/guides/image).

Sem um prompt, o modelo escolhe as camadas. `layers` na tarefa concluída diz onde cada uma fica.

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
