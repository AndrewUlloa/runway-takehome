---
title: Kits de développement logiciel (SDK)
summary: Téléchargez les SDK Runway Dev pour Node.js et Python. Utilisez les bibliothèques officielles pour intégrer la génération de vidéos par IA à votre flux de développement.
type: reference
updated: 2026-12-30
related:
  - /guides/using-the-api: Les étapes derrière chaque requête
  - /errors/errors: Quelles erreurs les SDK relancent
  - /guides/task-lifecycle: Ce que signifie chaque statut de tâche
---

## SDK disponibles {#available-sdks}

Nos SDK facilitent les échanges avec notre API. Ils appliquent les bonnes pratiques et offrent la sûreté du typage, ce qui aide à éviter les erreurs et simplifie l’écriture du code.

### Node.js {#node-js}

https://www.npmjs.com/package/@runwayml/sdk

Le SDK Node.js inclut les liaisons TypeScript. Il est compatible avec Node 18 et versions ultérieures, et s’installe avec `npm`, `yarn` ou `pnpm`.

### Python {#python}

https://pypi.org/project/runwayml/

Le SDK Python inclut des annotations de type compatibles avec MyPy. Il est compatible avec Python 3.9 et versions ultérieures.

## Générer du contenu {#generating-content}

Vous pouvez créer du contenu avec notre API grâce aux méthodes documentées dans la [référence de l’API](/api). Par exemple, `POST /v1/text_to_image` accepte une entrée et produit une image en sortie.

Chaque point de terminaison qui lance une génération est disponible comme membre des SDK. Voici la correspondance entre certains points de terminaison et les méthodes des SDK :

**Node**

| Opération | Point de terminaison | Méthode du SDK Node.js |
| - | - | - |
| Générer une image | `POST /v1/text_to_image` | `client.textToImage.create` |
| Générer une vidéo | `POST /v1/image_to_video` | `client.imageToVideo.create` |
| Générer une vidéo à partir de texte | `POST /v1/text_to_video` | `client.textToVideo.create` |
| Performance de personnage | `POST /v1/character_performance` | `client.characterPerformance.create` |

**Python**

| Opération | Point de terminaison | Méthode du SDK Python |
| - | - | - |
| Générer une image | `POST /v1/text_to_image` | `client.text_to_image.create` |
| Générer une vidéo | `POST /v1/image_to_video` | `client.image_to_video.create` |
| Générer une vidéo à partir de texte | `POST /v1/text_to_video` | `client.text_to_video.create` |
| Performance de personnage | `POST /v1/character_performance` | `client.character_performance.create` |

L’appel de ces méthodes crée une tâche. Une tâche est l’enregistrement de l’opération de génération. La réponse de la méthode ressemble à ceci :

::sample created-task

Le champ `id` est l’identifiant unique de la tâche. Il vous permet de récupérer l’état et la sortie de la tâche avec le [point de terminaison `GET /v1/tasks/{id}`](/api/get-task), disponible dans les SDK avec la méthode `tasks.retrieve`.

::sample read-task

La réponse de la méthode ressemble à ceci :

::sample pending-task

La [référence de l’API](/api/get-task) décrit les états possibles d’une tâche, ainsi que les champs disponibles pour chacun.

Les tâches sont traitées de façon asynchrone. La méthode `tasks.retrieve` renvoie l’état actuel de la tâche, que vous pouvez interroger jusqu’à la fin du traitement. La tâche finit par passer à l’état `SUCCEEDED`, `CANCELLED` ou `FAILED`.

Nous recommandons un intervalle d’au moins 5 secondes entre deux interrogations. Ajoutez aussi une gigue et gérez les réponses autres que 200 avec un backoff exponentiel. Évitez les intervalles fixes (comme avec `setInterval` en JavaScript), car la latence de l’API peut rendre les interrogations trop fréquentes.

### Interrogation intégrée des tâches {#built-in-task-polling}

Pour plus de commodité, toutes les méthodes des SDK qui renvoient une tâche incluent une méthode auxiliaire qui interroge l’API jusqu’à obtenir la sortie. Vous écrivez ainsi moins de code pour attendre la fin d’une tâche.

**Node**

La méthode `waitForTaskOutput` est disponible sur la réponse non attendue (sans `await`) des méthodes `create` de `textToImage`, `imageToVideo` et des autres points de terminaison qui lancent des générations.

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

Si la tâche échoue (c’est-à-dire si son état devient `FAILED`), une erreur `TaskFailedError` est levée. Vous devez la gérer de façon appropriée.

```ts Gérer les erreurs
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

La méthode `waitForTaskOutput` accepte un paramètre facultatif `options`, qui permet de définir un délai d’expiration et un `AbortSignal`.

::sample limit-the-wait

Par défaut, `waitForTaskOutput` attend 30 minutes avant d’expirer. À l’expiration, une erreur `TaskTimedOutError` est levée. Passez `null` à `timeout` pour attendre indéfiniment. Désactiver le délai n’est pas recommandé : votre serveur pourrait rencontrer des problèmes si votre projet atteint sa limite de simultanéité ou si Runway Dev subit une panne.

Il est recommandé d’utiliser un `AbortSignal` pour annuler l’interrogation si vous appelez `waitForTaskOutput` dans le gestionnaire d’une requête entrante, par exemple sur un serveur web. Voici comment l’intégrer correctement à votre application :

::sample wait-in-a-web-server--server-express-ts

::sample wait-in-a-web-server--server-koa-ts

::sample wait-in-a-web-server--server-socketio-ts

> [!CAUTION] Danger
> Déclencher l’`abortSignal` passé à `waitForTaskOutput` ou atteindre le `timeout` indiqué n’annule pas la tâche. Pour l’annuler, appelez le [point de terminaison d’annulation](/api/delete-task).

Outre les méthodes qui créent des tâches, la méthode `tasks.retrieve` renvoie aussi une promesse dotée d’une méthode `waitForTaskOutput`. Celle-ci équivaut à la méthode `waitForTaskOutput` de la réponse non attendue des méthodes `create`.

::sample wait-from-id

C’est utile pour créer une tâche dans une requête et attendre sa sortie dans une autre, ou pour gérer le cas où le client se déconnecte avant la fin de la tâche.

Notez que vous devez tout de même gérer les erreurs `TaskFailedError` et `TaskTimedOutError` avec cette méthode.

**Python**

La méthode `wait_for_task_output` est disponible sur la réponse non attendue des méthodes `create` de `text_to_image`, `image_to_video` et des autres méthodes qui lancent des générations.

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

Si la tâche échoue (c’est-à-dire si son état devient `FAILED`), une exception `TaskFailedError` est levée. Vous devez la gérer de façon appropriée.

```python Gérer les erreurs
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

La méthode `wait_for_task_output` accepte un paramètre facultatif `timeout`, qui définit en secondes la durée maximale d’attente de la fin de la tâche. S’il n’est pas défini, le délai par défaut est de 30 minutes. Passez `None` à `timeout` pour attendre indéfiniment. Désactiver le délai n’est pas recommandé : votre serveur pourrait rencontrer des problèmes si votre projet atteint sa limite de simultanéité ou si Runway Dev subit une panne.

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

Lorsque le délai est atteint, une exception `TaskTimeoutError` est levée.

> [!WARNING] Attention
> Atteindre le délai n’annule pas la tâche. Pour l’annuler, appelez le [point de terminaison d’annulation](/api/delete-task).

Outre les méthodes qui créent des tâches, la méthode `tasks.retrieve` renvoie aussi une promesse dotée d’une méthode `wait_for_task_output`. Celle-ci équivaut à la méthode `wait_for_task_output` de la réponse non attendue des méthodes `create`.

```python Python
task_output = await client.tasks.retrieve(image_task.id).wait_for_task_output()
print(task_output.output[0])
```

C’est utile pour créer une tâche dans une requête et attendre sa sortie dans une autre, ou pour gérer le cas où le client se déconnecte avant la fin de la tâche.

Notez que vous devez tout de même gérer les erreurs `TaskFailedError` et `TaskTimeoutError` avec cette méthode.

## Skills de code et outil pour agents {#code-skills-agent-tool}

Le [dépôt Runway Skills](https://github.com/runwayml/skills) rassemble des outils, des exemples et des skills d’agents pour travailler avec Runway Dev. Il comprend :

* **Skills Claude Code** - Des skills prêts à l’emploi pour que les agents IA interagissent avec Runway Dev
* **Exemples de code et de prompts** - Des exemples d’implémentation et des modèles d’intégration
