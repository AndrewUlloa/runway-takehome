---
title: Como gerar com um Model Router
summary: Chame os endpoints de Model Router da Runway com um ID de configuração para encaminhar a geração de vídeo, imagem ou áudio ao modelo certo. Leia os metadados da resposta, valide o roteamento com uma simulação HTTP e trate erros de nenhum modelo elegível.
type: guide
updated: 2026-12-30
related:
  - /model-routers/configuration: Mude o que o router pode escolher
  - /guides/task-lifecycle: Espere o resultado
  - /errors/troubleshooting: Resolva uma requisição que falha
---

Depois de [criar uma configuração](/model-routers/configuration), roteie uma geração chamando o endpoint da sua modalidade com o ID da configuração no campo `configId` e um payload `input` independente do modelo:

| Modalidade | Endpoint |
| - | - |
| Vídeo | `POST /v1/generate/video` |
| Imagem | `POST /v1/generate/image` |
| Áudio | `POST /v1/generate/audio` |

O roteador filtra os modelos elegíveis para a modalidade, escolhe um conforme a sua preferência de otimização, gera a saída e retorna o resultado com metadados sobre o modelo escolhido.

## Gere vídeo {#generate-video}

Passe o ID da configuração no campo `configId` e coloque as opções de geração em `input`. Não especifique um `model`: o roteador escolhe por você.

::sample router-video

**cURL**

Se ainda não está pronto para escrever código, você pode testar a API com cURL.

```sh cURL
# Replace the config ID and example URL below with your own
curl -X POST https://api.dev.runwayml.com/v1/generate/video \
  -d '{
    "configId": "preview-fast",
    "input": {
      "referenceImages": [
        {
          "uri": "https://upload.wikimedia.org/wikipedia/commons/8/85/Tour_Eiffel_Wikimedia_Commons_(cropped).jpg",
          "role": "first"
        }
      ],
      "promptText": "A timelapse on a sunny day with clouds flying by",
      "aspectRatio": "16:9",
      "duration": 5
    }
  }' \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

## Gere imagem {#generate-image}

O mesmo padrão do vídeo: `configId` mais um objeto `input`. Os campos de `input` para imagem incluem `promptText`, `referenceImages` (opcional), `aspectRatio`, `resolution` e `outputCount`. Veja o esquema completo na [referência da API](/api/routed-image).

::sample router-image

## Gere áudio {#generate-audio}

O áudio usa `POST /v1/generate/audio`. Defina `input.type` como `speech` (lê `promptText` como roteiro), `audio` (trata `promptText` como a descrição do som desejado) ou `music` (trata `promptText` como a descrição de uma música ou faixa instrumental). Os campos opcionais dependem do tipo: `voice` escolhe a voz, `referenceAudios` e `loop` valem só para `audio`, e `duration` aceita 0,5–30 segundos em `audio` ou segundos inteiros de 3 a 600 em `music`. Veja a [referência da API](/api/routed-audio).

::sample router-audio

## Entenda a resposta {#understand-the-response}

Toda resposta bem-sucedida inclui metadados que descrevem a decisão de roteamento, para você depurar o comportamento e entender por que um modelo foi escolhido:

* O **modelo** que foi de fato usado.
* O **ID de configuração** aplicado.
* A **preferência de otimização** em vigor.
* O **custo efetivo** da geração, em créditos.

Você é cobrado pelo modelo que o roteador escolher, pela tarifa padrão dele. Veja as tarifas por modelo em [Preços](/guides/pricing).

## Valide com uma simulação {#validate-with-a-dry-run}

Hoje você pode simular uma solicitação do Model Router pela API ou pelo portal do desenvolvedor; o suporte nos SDKs chegará em breve. Use simulações para testar uma decisão de roteamento sem gerar nem cobrar créditos. Para isso, chame o endpoint de geração com `dryRun: true` (curl ou qualquer cliente HTTP):

::sample router-dry-run

Uma simulação retorna metadados no mesmo formato de uma geração real: o modelo que seria usado, o ID de configuração e a preferência aplicados e um custo **estimado** pelos preços atuais. Porém, nenhum arquivo é gerado, armazenado ou retornado, e a solicitação não é cobrada como geração. Se a solicitação e a configuração juntas causassem um [erro de nenhum modelo elegível](#no-eligible-model), a simulação retorna o mesmo erro, e você vê exatamente o que uma chamada real faria.

> [!NOTE] Dica
> As simulações também estão sujeitas aos limites de taxa padrão da API.

## Monte um ciclo de ferramentas {#compose-a-tool-loop}

Um padrão confiável para agentes e automação:

1. Crie ou atualize uma configuração com `POST /v1/routers` (ou altere as opções de um ID existente).
2. Se quiser, faça uma simulação HTTP com `dryRun: true` no endpoint da modalidade que usará de verdade (`/v1/generate/video`, `/v1/generate/image` ou `/v1/generate/audio`), com o mesmo `input` que pretende usar.
3. Leia `routing.model`, `routing.estimatedCost` e `routing.resolvedSettings` e ajuste a configuração ou a entrada se a escolha ou o custo estiver errado.
4. Chame o endpoint de geração de verdade (`generate.video.create`, `generate.image.create` ou `generate.audio.create` no SDK, ou HTTP sem `dryRun`) e aguarde a tarefa (`waitForTaskOutput` / `wait_for_task_output`, ou consulte `GET /v1/tasks/:id`).
5. Em caso de erro de [nenhum modelo elegível](#no-eligible-model), amplie a lista de permissão, aumente o teto de créditos da modalidade ou flexibilize a proporção ou a duração e simule de novo.

Mantenha os payloads da simulação e da chamada real idênticos, exceto por `dryRun`, para que a decisão de roteamento conferida corresponda ao que será cobrado.

## Nenhum modelo elegível {#no-eligible-model}

Uma solicitação pode falhar se nenhum modelo atender ao mesmo tempo às restrições da configuração e à solicitação. O erro identifica quais restrições eliminaram todos os modelos elegíveis: por exemplo, o máximo de créditos por geração e a duração solicitada não deixam nenhuma opção.

Para resolver, atualize a configuração no portal do desenvolvedor e ajuste as restrições, em geral habilitando mais modelos ou aumentando o máximo de créditos por geração da modalidade. Veja as opções disponíveis em [Como configurar um Model Router](/model-routers/configuration).
