---
title: Guia de primeiros passos da API
summary: Aprenda a usar o Runway Dev para gerar vídeo com IA. Siga o nosso guia passo a passo para integrar aos seus apps modelos da Runway e de outros laboratórios de ponta, como ByteDance, Kling, OpenAI e Alibaba.
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: O que cada status de tarefa significa
  - /assets/inputs: Quais arquivos você pode enviar, e de que tamanho
  - /api-details/sdks: Espere um resultado com um só método
---

Antes de começar, você precisa criar uma [conta do Runway Dev](/guides/setup).

## Como se comunicar com a API {#talking-to-the-api}

Você pode testar o seu código no [Playground](/playground) ou seguir os exemplos abaixo para começar.

**Como gerar vídeo**

Neste exemplo, usamos o modelo `seedance2_5` para gerar um vídeo a partir de uma imagem com o prompt de texto `A timelapse on a sunny day with clouds flying by`. No seu app, substitua `promptImage` pela URL de uma imagem e `promptText` pelo seu próprio prompt.

**Node**

Primeiro, instale o SDK da Runway. Você pode fazer isso com o npm:

```sh Terminal
npm install --save @runwayml/sdk
```

No código, agora você pode importar o SDK e começar a fazer solicitações:

::sample image-link-to-video

**Python**

Primeiro, instale o SDK da Runway. Você pode fazer isso com o pip:

```sh Terminal
pip install runwayml
```

No código, agora você pode importar o SDK e começar a fazer solicitações:

```python Python
from runwayml import RunwayML, TaskFailedError

client = RunwayML()

# Create a new image-to-video task using the "seedance2_5" model
try:
  task = client.image_to_video.create(
    model='seedance2_5',
    # Point this at your own image file
    prompt_image='https://upload.wikimedia.org/wikipedia/commons/8/85/Tour_Eiffel_Wikimedia_Commons_(cropped).jpg',
    prompt_text='A timelapse on a sunny day with clouds flying by',
    ratio='1280:720',
    duration=5,
  ).wait_for_task_output()

  print('Task complete:', task)
except TaskFailedError as e:
  print('The video failed to generate.')
  print(e.task_details)
```

**cURL**

Se ainda não está pronto para escrever código, você pode testar a API com cURL.

```sh cURL
# Replace the example URL below with your own image URL
curl -X POST https://api.dev.runwayml.com/v1/image_to_video \
  -d '{
    "promptImage": "https://upload.wikimedia.org/wikipedia/commons/8/85/Tour_Eiffel_Wikimedia_Commons_(cropped).jpg",
    "promptText": "A timelapse on a sunny day with clouds flying by",
    "model": "seedance2_5",
    "ratio": "1280:720",
    "duration": 5
  }' \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

Este comando inicia uma tarefa de imagem para vídeo com o modelo "seedance2_5". Uma resposta JSON com o ID da tarefa aparecerá no terminal, e você pode usá-lo para consultar o status.

### Como enviar imagens codificadas em base64 como URIs de dados {#uploading-base64-encoded-images-as-data-uris}

Você também pode enviar imagens codificadas em base64 (como URI de dados) em vez de apontar para uma URL externa. Isso é útil quando você trabalha com um arquivo de imagem local e quer evitar uma ida e volta extra na rede.

Para isso, passe a string da imagem em base64 como URI de dados no campo `promptImage`, no lugar de uma URL. Para tipos de arquivo e limites de tamanho, veja a página [Entradas](/assets/inputs).

::sample image-file-to-video

### Texto para vídeo (sem imagem de entrada) {#text-to-video-without-an-input-image}

O Seedance 2.5 também gera vídeo só a partir de texto, sem imagem de entrada. Envie solicitações só com texto para `POST /v1/text_to_video` (`client.textToVideo` no Node, `client.text_to_video` no Python). `POST /v1/image_to_video` exige `promptImage`.

::sample home-text-to-video

**Como gerar imagens**

Neste exemplo, usamos o modelo `gen4_image` para gerar uma imagem da Torre Eiffel no estilo do quadro A Noite Estrelada. Para isso, passamos imagens de referência da Torre Eiffel e de A Noite Estrelada e usamos `promptText` para dizer que queremos a torre no estilo do quadro. As imagens de referência podem ser citadas no prompt com uma menção @ que usa a `tag` da imagem.

::sample image-with-references

**cURL**

Se ainda não está pronto para escrever código, você pode testar a API com cURL.

```sh cURL
# Replace the example URL below with your own image URL
curl -X POST https://api.dev.runwayml.com/v1/text_to_image \
  -d '{
    "promptText": "@EiffelTower painted in the style of @StarryNight",
    "model": "gen4_image",
    "ratio": "1920:1080",
    "referenceImages": [
      {
        "uri": "https://upload.wikimedia.org/wikipedia/commons/8/85/Tour_Eiffel_Wikimedia_Commons_(cropped).jpg",
        "tag": "EiffelTower"
      },
      {
        "uri": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg/1513px-Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg",
        "tag": "StarryNight"
      }
    ]
  }' \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

### Como enviar imagens codificadas em base64 como URIs de dados {#uploading-base64-encoded-images-as-data-uris-1}

Você também pode enviar imagens codificadas em base64 (como URI de dados) em vez de apontar para uma URL externa. Isso é útil quando você trabalha com um arquivo de imagem local e quer evitar uma ida e volta extra na rede.

Para isso, passe a string da imagem em base64 como URI de dados em `uri` de um objeto `referenceImage`, no lugar de uma URL. Para tipos de arquivo e limites de tamanho, veja a página [Entradas](/assets/inputs).

Neste exemplo, usamos o modelo `gen4_image` para gerar a imagem de um coelhinho de frente para a câmera. Fornecemos a imagem de referência de um coelho, citada com uma menção @ em `promptText`, e uma imagem de referência sem tag, que o modelo usará como estilo da imagem de saída.

::sample image-with-file-reference

## Tags de requisição {#request-tags}

Você pode definir tags personalizadas no cabeçalho `X-Runway-Tags` para atribuir os créditos de uma solicitação a uma equipe, um ambiente ou um projeto, por exemplo.

```sh Tags de requisição
-H "X-Runway-Tags: team:growth,env:prod"
```

No SDK, passe esse cabeçalho nas opções da solicitação (`headers` no Node, `extra_headers` no Python). Veja em [Tags de requisição](/usage/request-tags) as regras das tags e como lê-las no uso de créditos.

## Recursos adicionais {#additional-resources}

* **[Repositório Runway Skills](https://github.com/runwayml/skills)** - ferramentas, exemplos de código e skills de agente para o Runway Dev
