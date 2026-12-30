---
title: Início rápido
summary: Faça sua primeira geração na Runway Dev. Configure com seu agente de código ou instale a CLI da Runway e gere pelo terminal.
type: quickstart
updated: 2026-12-30
related:
  - /guides/using-the-api: Crie sua primeira geração na Runway Dev
  - /guides/models: Veja os modelos disponíveis e seus detalhes
  - /guides/pricing: Custos por modelo
  - /api: Leia sobre como interagir com a API
---

Este início rápido leva você de uma conta nova na Runway Dev até a primeira geração. Você escolhe uma ferramenta, salva uma chave de API, adiciona créditos, gera uma imagem e a transforma em vídeo. Leva cerca de cinco minutos.

## O jeito mais rápido: use um agente de código {#quickest-start-use-a-coding-agent}

Peça ao seu agente de código para guiar você por todo este início rápido:

```text Prompt
Read https://docs.dev.runwayml.com/guides/quickstart.md and walk me through the quickstart steps.
```

## Escolha sua ferramenta {#choose-your-tool}

### CLI (recomendada) {#cli-recommended}

A CLI da Runway é o jeito mais simples e rápido de começar. Cada geração é um comando.

No macOS e no Linux:

::sample install--command-line-homebrew

Requer o Node 20 ou mais recente:

::sample install--command-line-npm

Para binários independentes e outras formas de instalar, consulte o [guia de instalação da CLI](https://github.com/runwayml/cli#installation).

### Node {#node}

Chame a Runway em um app ou script JavaScript ou TypeScript com o SDK de Node. Instale:

::sample install--typescript-and-javascript

### Python {#python}

Chame a Runway em um app ou script Python com o SDK de Python. Instale:

::sample install--python

### cURL {#curl}

Envie requisições HTTP por conta própria, em qualquer linguagem, sem instalar nada.

## 1. Salve sua chave de API {#1-save-your-api-key}

Crie uma chave no [portal do desenvolvedor](/console/keys). A chave aparece uma única vez, então copie-a e salve-a em um cofre ou gerenciador de senhas.

### Com a CLI {#with-the-cli}

Execute isto, cole a chave e pressione Enter:

::sample save-your-api-key--command-line

A chave não aparece na tela nem fica no histórico do shell. A CLI confere a chave, salva em um perfil no seu computador para os próximos comandos e mostra seu saldo de créditos.

Se `RUNWAYML_API_SECRET` já estiver definida no seu terminal, a CLI usa essa chave no lugar da que você salvou.

### Com Node, Python ou cURL {#with-node-python-or-curl}

No seu terminal, na pasta do projeto, salve a chave em um arquivo `.env` e mantenha esse arquivo fora do git.

Execute isto, cole a chave e pressione Enter. A chave não aparece na tela nem fica no histórico do shell.

::sample save-your-api-key--macos-and-linux

Execute isto no PowerShell, cole a chave e pressione Enter. A chave não aparece na tela.

::sample save-your-api-key--windows

## 2. Adicione créditos {#2-add-credits}

Adicione créditos na aba [Cobrança](/console/billing) do portal do desenvolvedor.

Você pode consultar seu saldo de créditos a qualquer momento:

::sample check-your-sign-in-and-credits--command-line

## 3. Gere uma imagem {#3-generate-an-image}

### CLI (recomendada) {#image-cli}

Use o comando `generate`, informando o modelo. A CLI espera a geração da imagem terminar e a salva como `penguin.png` na pasta atual, substituindo qualquer arquivo com esse nome:

```sh Terminal
runway generate --model seedream5_flash --prompt-text "An emperor penguin standing on snowy ice in bright polar daylight, wildlife documentary photography" --ratio 1024:1024 -o penguin.png
```

### Node {#image-node}

Salve isto como `image.mjs`:

```js image.mjs
import RunwayML from '@runwayml/sdk';

const client = new RunwayML();

const task = await client.textToImage
  .create({
    model: 'seedream5_flash',
    promptText: 'An emperor penguin standing on snowy ice in bright polar daylight, wildlife documentary photography',
    ratio: '1024:1024',
  })
  .waitForTaskOutput();

console.log(task.output[0]);
```

Execute. `--env-file` carrega a chave do `.env` (Node 20.6 ou mais recente):

```sh Terminal
node --env-file=.env image.mjs
```

### Python {#image-python}

Salve isto como `image.py`:

```python image.py
from dotenv import load_dotenv
from runwayml import RunwayML

load_dotenv()  # loads the key from .env
client = RunwayML()

task = client.text_to_image.create(
  model='seedream5_flash',
  prompt_text='An emperor penguin standing on snowy ice in bright polar daylight, wildlife documentary photography',
  ratio='1024:1024',
).wait_for_task_output()

print(task.output[0])
```

Execute:

```sh Terminal
python image.py
```

### cURL {#image-curl}

Carregue a chave do `.env` no seu shell e inicie a tarefa:

```sh Terminal
source .env

curl -X POST https://api.dev.runwayml.com/v1/text_to_image \
  -d '{
    "model": "seedream5_flash",
    "promptText": "An emperor penguin standing on snowy ice in bright polar daylight, wildlife documentary photography",
    "ratio": "1024:1024"
  }' \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

Depois, consulte a tarefa com o `id` da resposta:

```sh Terminal
curl https://api.dev.runwayml.com/v1/tasks/YOUR_TASK_ID \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

## 4. Transforme a imagem em vídeo {#4-turn-the-image-into-a-video}

Use a imagem do passo 3 como o primeiro quadro de um vídeo.

### CLI (recomendada) {#video-cli}

Passe o arquivo `penguin.png` do passo 3 e a CLI faz o upload por você. Este modelo de vídeo aceita vários endpoints, então vamos especificar `image-to-video`:

```sh Terminal
runway generate image-to-video --model seedance2_5_flash --prompt-image penguin.png --prompt-text "The penguin waddles to the edge of the ice and dives into the ocean with a splash" --ratio 960:960 --duration 5 -o penguin.mp4
```

A CLI espera a geração do vídeo terminar e o salva como `penguin.mp4`, substituindo qualquer arquivo com esse nome.

### Node {#video-node}

Salve isto como `video.mjs`:

```js video.mjs
import RunwayML from '@runwayml/sdk';

const client = new RunwayML();

const task = await client.imageToVideo
  .create({
    model: 'seedance2_5_flash',
    promptImage: process.argv[2], // the image link from step 3
    promptText: 'The penguin waddles to the edge of the ice and dives into the ocean with a splash',
    ratio: '960:960',
    duration: 5,
  })
  .waitForTaskOutput();

console.log(task.output[0]);
```

Execute. Substitua `IMAGE_URL` pelo link que o passo 3 mostrou e mantenha as aspas:

```sh Terminal
node --env-file=.env video.mjs "IMAGE_URL"
```

### Python {#video-python}

Salve isto como `video.py`:

```python video.py
import sys

from dotenv import load_dotenv
from runwayml import RunwayML

load_dotenv()
client = RunwayML()

task = client.image_to_video.create(
  model='seedance2_5_flash',
  prompt_image=sys.argv[1],  # the image link from step 3
  prompt_text='The penguin waddles to the edge of the ice and dives into the ocean with a splash',
  ratio='960:960',
  duration=5,
).wait_for_task_output()

print(task.output[0])
```

Execute. Substitua `IMAGE_URL` pelo link que o passo 3 mostrou e mantenha as aspas:

```sh Terminal
python video.py "IMAGE_URL"
```

### cURL {#video-curl}

Substitua `IMAGE_URL` pelo link da imagem da tarefa concluída no passo 3 e mantenha as aspas:

```sh Terminal
curl -X POST https://api.dev.runwayml.com/v1/image_to_video \
  -d '{
    "model": "seedance2_5_flash",
    "promptImage": "IMAGE_URL",
    "promptText": "The penguin waddles to the edge of the ice and dives into the ocean with a splash",
    "ratio": "960:960",
    "duration": 5
  }' \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

## Próximos passos {#next-steps}

- [Como usar a API](/guides/using-the-api)
- [Modelos](/guides/models)
- [Preços](/guides/pricing)
- [Referência da API](/api)
- [CLI da Runway](https://github.com/runwayml/cli)
