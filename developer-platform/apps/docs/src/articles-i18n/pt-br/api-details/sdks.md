---
title: Kits de desenvolvimento de software (SDKs)
summary: Baixe os SDKs do Runway Dev para Node.js e Python. Use as bibliotecas oficiais para integrar a geração de vídeo com IA ao seu fluxo de desenvolvimento.
type: reference
updated: 2026-12-30
related:
  - /guides/using-the-api: As etapas por trás de cada requisição
  - /errors/errors: Quais erros os SDKs repetem
  - /guides/task-lifecycle: O que cada status de tarefa significa
---

## SDKs disponíveis {#available-sdks}

Oferecemos SDKs para facilitar a interação com a nossa API. Eles seguem as boas práticas e oferecem segurança de tipos, o que ajuda a evitar erros e facilita escrever código.

### Node.js {#node-js}

https://www.npmjs.com/package/@runwayml/sdk

O SDK de Node.js inclui bindings de TypeScript. É compatível com Node 18 ou superior e pode ser instalado com `npm`, `yarn` ou `pnpm`.

### Python {#python}

https://pypi.org/project/runwayml/

O SDK de Python inclui anotações de tipo compatíveis com o MyPy. É compatível com Python 3.9 ou superior.

## Como gerar conteúdo {#generating-content}

Você pode criar conteúdo com a nossa API usando os métodos documentados na [referência da API](/api). Por exemplo, `POST /v1/text_to_image` recebe uma entrada e produz uma imagem como saída.

Cada endpoint da API que inicia uma geração está disponível como membro dos SDKs. Veja a correspondência entre alguns endpoints da API e os métodos dos SDKs:

**Node**

| Operação | Endpoint da API | Método do SDK de Node.js |
| - | - | - |
| Gerar uma imagem | `POST /v1/text_to_image` | `client.textToImage.create` |
| Gerar um vídeo | `POST /v1/image_to_video` | `client.imageToVideo.create` |
| Gerar um vídeo a partir de texto | `POST /v1/text_to_video` | `client.textToVideo.create` |
| Performance de personagem | `POST /v1/character_performance` | `client.characterPerformance.create` |

**Python**

| Operação | Endpoint da API | Método do SDK de Python |
| - | - | - |
| Gerar uma imagem | `POST /v1/text_to_image` | `client.text_to_image.create` |
| Gerar um vídeo | `POST /v1/image_to_video` | `client.image_to_video.create` |
| Gerar um vídeo a partir de texto | `POST /v1/text_to_video` | `client.text_to_video.create` |
| Performance de personagem | `POST /v1/character_performance` | `client.character_performance.create` |

Chamar esses métodos cria uma tarefa. Uma tarefa é o registro da operação de geração. A resposta do método será parecida com esta:

::sample created-task

O campo `id` é o identificador único da tarefa. Com ele, você pode obter o status e a saída da tarefa no [endpoint `GET /v1/tasks/{id}`](/api/get-task), disponível nos SDKs como o método `tasks.retrieve`.

::sample read-task

A resposta do método será parecida com esta:

::sample pending-task

A [referência da API](/api/get-task) documenta os status que uma tarefa pode ter e os campos disponíveis em cada um.

As tarefas são processadas de forma assíncrona. O método `tasks.retrieve` retorna o status atual da tarefa, que você pode consultar periodicamente até a conclusão. No fim, a tarefa passará para o status `SUCCEEDED`, `CANCELLED` ou `FAILED`.

Ao consultar, recomendamos um intervalo de 5 segundos ou mais. Adicione também jitter e trate respostas diferentes de 200 com backoff exponencial. Evite consultas em intervalo fixo (como com o `setInterval` do JavaScript), pois a latência da API pode torná-las frequentes demais.

### Consulta de tarefas integrada {#built-in-task-polling}

Para sua conveniência, todos os métodos dos SDKs que retornam uma tarefa incluem um método auxiliar que consulta a saída da tarefa. Isso reduz o código necessário para esperar a conclusão.

**Node**

O método `waitForTaskOutput` está presente na resposta sem await dos métodos `create` de `textToImage`, `imageToVideo` e outros endpoints que iniciam gerações.

::sample wait-for-output

::sample store-the-id

```ts TypeScript
// ❌ If you await the response from `create`, the result not have access to
// `waitForTaskOutput`.
const awaitedImageTask = await client.textToImage.create({
  model: 'gen4_image',
  promptText: 'A beautiful sunset over a calm ocean',
  ratio: '1360:768',
});
const taskOutput = await awaitedImageTask.waitForTaskOutput();
```

Se a tarefa falhar (ou seja, se o status passar a `FAILED`), um `TaskFailedError` será lançado. Trate esse erro adequadamente.

```ts Tratar erros
import { TaskFailedError } from '@runwayml/sdk';
try {
  const imageTask = await client.textToImage
    .create({
      model: 'gen4_image',
      promptText: 'A beautiful sunset over a calm ocean',
      ratio: '1360:768',
    })
    .waitForTaskOutput();
} catch (error) {
  if (error instanceof TaskFailedError) {
    // `taskDetails` contains the output of the tasks.retrieve call.
    console.error('Task failed:', error.taskDetails);
  } else {
    throw error;
  }
}
```

O método `waitForTaskOutput` aceita um parâmetro opcional `options`, usado para definir um tempo limite e um `AbortSignal`.

::sample limit-the-wait

Por padrão, `waitForTaskOutput` espera 30 minutos antes de expirar. Quando o tempo se esgota, um `TaskTimedOutError` é lançado. Passe `null` para `timeout` para esperar indefinidamente. Não recomendamos desativar o tempo limite, pois o seu servidor pode ter problemas se o projeto atingir o limite de simultaneidade ou se o Runway Dev ficar fora do ar.

Recomendamos usar um `AbortSignal` para cancelar a consulta se você usar `waitForTaskOutput` no handler de uma solicitação recebida, como em um servidor web. Veja um exemplo de como integrar isso corretamente à sua aplicação:

::sample wait-in-a-web-server--server-express-ts

::sample wait-in-a-web-server--server-koa-ts

::sample wait-in-a-web-server--server-socketio-ts

> [!CAUTION] Perigo
> Acionar o `abortSignal` passado a `waitForTaskOutput` ou atingir o `timeout` informado não cancela a tarefa. Para cancelá-la, é preciso chamar o [endpoint de cancelamento](/api/delete-task).

Além dos métodos que criam tarefas, o método `tasks.retrieve` também retorna uma promise com um método `waitForTaskOutput`. Ele equivale ao método `waitForTaskOutput` da resposta sem await dos métodos `create`.

::sample wait-from-id

Isso é útil para criar uma tarefa em uma solicitação e esperar a saída em outra, ou para tratar o caso em que o cliente se desconecta antes da conclusão da tarefa.

Lembre-se de que ainda é preciso tratar `TaskFailedError` e `TaskTimedOutError` ao usar este método.

**Python**

O método `wait_for_task_output` está presente na resposta sem await dos métodos `create` de `text_to_image`, `image_to_video` e outros métodos que iniciam gerações.

```python Python
from runwayml import RunwayML
client = RunwayML()

image_task = client.text_to_image.create(
  model='gen4_image',
  prompt_text='A beautiful sunset over a calm ocean',
  ratio='1360:768',
)
task_output = image_task.wait_for_task_output()
print(task_output.output[0])
```

Se a tarefa falhar (ou seja, se o status passar a `FAILED`), um `TaskFailedError` será gerado. Trate esse erro adequadamente.

```python Tratar erros
from runwayml import RunwayML, TaskFailedError
client = RunwayML()

# 🚨 When performing a generation, be sure to add appropriate rate limiting
# and other safeguards to prevent abuse.
try:
  image_task = client.text_to_image.create(
    model='gen4_image',
    prompt_text='A beautiful sunset over a calm ocean',
    ratio='1360:768',
  )
  task_output = image_task.wait_for_task_output()
except TaskFailedError as e:
  print('Task failed:', e.task_details)
```

O método `wait_for_task_output` aceita um parâmetro opcional `timeout`, que define em segundos o tempo máximo de espera pela conclusão da tarefa. Se não for informado, o tempo limite padrão é de 30 minutos. Passe `None` para `timeout` para esperar indefinidamente. Não recomendamos desativar o tempo limite, pois o seu servidor pode ter problemas se o projeto atingir o limite de simultaneidade ou se o Runway Dev ficar fora do ar.

```python Python
from runwayml import RunwayML
client = RunwayML()

image_task = client.text_to_image.create(
  model='gen4_image',
  prompt_text='A beautiful sunset over a calm ocean',
  ratio='1360:768',
).wait_for_task_output(
  # Wait up to 5 minutes for the task to complete
  timeout=5 * 60,
)
```

Quando o tempo limite é atingido, um `TaskTimeoutError` é gerado.

> [!WARNING] Cuidado
> Atingir o tempo limite não cancela a tarefa. Para cancelá-la, é preciso chamar o [endpoint de cancelamento](/api/delete-task).

Além dos métodos que criam tarefas, o método `tasks.retrieve` também retorna uma promise com um método `wait_for_task_output`. Ele equivale ao método `wait_for_task_output` da resposta sem await dos métodos `create`.

```python Python
task_output = await client.tasks.retrieve(image_task.id).wait_for_task_output()
print(task_output.output[0])
```

Isso é útil para criar uma tarefa em uma solicitação e esperar a saída em outra, ou para tratar o caso em que o cliente se desconecta antes da conclusão da tarefa.

Lembre-se de que ainda é preciso tratar `TaskFailedError` e `TaskTimeoutError` ao usar este método.

## Skills de código e ferramenta para agentes {#code-skills-agent-tool}

O [repositório Runway Skills](https://github.com/runwayml/skills) reúne ferramentas, exemplos e skills de agentes para trabalhar com o Runway Dev. Ele inclui:

* **Skills do Claude Code** - Skills prontas para agentes de IA interagirem com o Runway Dev
* **Exemplos de código e prompts** - Implementações de exemplo e padrões de integração
