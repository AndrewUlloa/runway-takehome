---
title: Démarrage rapide
summary: Créez votre première génération sur Runway Dev. Laissez votre agent de code tout configurer, ou installez la CLI Runway et générez depuis votre terminal.
type: quickstart
updated: 2026-12-30
related:
  - /guides/using-the-api: Créer votre première génération sur Runway Dev
  - /guides/models: Voir les modèles disponibles et leurs détails
  - /guides/pricing: Le coût de chaque modèle
  - /api: Découvrir comment interagir avec l’API
---

Ce guide vous mène d’un nouveau compte Runway Dev à votre première génération. Vous choisissez un outil, enregistrez une clé API, ajoutez des crédits, générez une image, puis la transformez en vidéo. Comptez environ cinq minutes.

## Le plus rapide : utiliser un agent de code {#quickest-start-use-a-coding-agent}

Demandez à votre agent de code de vous guider tout au long de ce démarrage :

```text Prompt
Read https://docs.dev.runwayml.com/guides/quickstart.md and walk me through the quickstart steps.
```

## Choisir votre outil {#choose-your-tool}

### CLI (recommandée) {#cli-recommended}

La CLI Runway est le moyen le plus simple et le plus rapide de commencer. Chaque génération tient en une commande.

Sur macOS et Linux :

::sample install--command-line-homebrew

Nécessite Node 20 ou une version ultérieure :

::sample install--command-line-npm

Pour les exécutables autonomes et les autres modes d’installation, consultez le [guide d’installation de la CLI](https://github.com/runwayml/cli#installation).

### Node {#node}

Appelez Runway depuis une application ou un script JavaScript ou TypeScript avec le SDK Node. Installez-le :

::sample install--typescript-and-javascript

### Python {#python}

Appelez Runway depuis une application ou un script Python avec le SDK Python. Installez-le :

::sample install--python

### cURL {#curl}

Envoyez vous-même des requêtes HTTP, depuis n’importe quel langage, sans rien installer.

## 1. Enregistrer votre clé API {#1-save-your-api-key}

Créez une clé dans le [portail développeur](/console/keys). La clé n’est affichée qu’une fois : copiez-la et enregistrez-la dans un coffre-fort ou un gestionnaire de mots de passe.

### Avec la CLI {#with-the-cli}

Lancez cette commande, collez la clé, puis appuyez sur Entrée :

::sample save-your-api-key--command-line

La clé n’apparaît pas à l’écran et n’est pas enregistrée dans l’historique du shell. La CLI la vérifie, l’enregistre dans un profil sur votre ordinateur pour toutes les commandes suivantes, puis affiche votre solde de crédits.

Si `RUNWAYML_API_SECRET` est déjà définie dans votre terminal, la CLI utilise cette clé à la place de celle que vous avez enregistrée.

### Avec Node, Python ou cURL {#with-node-python-or-curl}

Dans votre terminal, depuis le dossier de votre projet, enregistrez la clé dans un fichier `.env` et gardez ce fichier hors de git.

Lancez cette commande, collez la clé, puis appuyez sur Entrée. La clé n’apparaît pas à l’écran et n’est pas enregistrée dans l’historique du shell.

::sample save-your-api-key--macos-and-linux

Lancez cette commande dans PowerShell, collez la clé, puis appuyez sur Entrée. La clé n’apparaît pas à l’écran.

::sample save-your-api-key--windows

## 2. Ajouter des crédits {#2-add-credits}

Ajoutez des crédits dans l’onglet [Facturation](/console/billing) du portail développeur.

Vous pouvez consulter votre solde de crédits à tout moment :

::sample check-your-sign-in-and-credits--command-line

## 3. Générer une image {#3-generate-an-image}

### CLI (recommandée) {#image-cli}

Utilisez la commande `generate` en précisant le modèle. La CLI attend la fin de la génération de l’image et l’enregistre sous `penguin.png` dans le dossier actuel, en remplaçant tout fichier du même nom :

```sh Terminal
runway generate --model seedream5_flash --prompt-text "An emperor penguin standing on snowy ice in bright polar daylight, wildlife documentary photography" --ratio 1024:1024 -o penguin.png
```

### Node {#image-node}

Enregistrez ce code sous `image.mjs` :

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

Lancez-le. `--env-file` charge la clé depuis `.env` (Node 20.6 ou version ultérieure) :

```sh Terminal
node --env-file=.env image.mjs
```

### Python {#image-python}

Enregistrez ce code sous `image.py` :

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

Lancez-le :

```sh Terminal
python image.py
```

### cURL {#image-curl}

Chargez la clé de `.env` dans votre shell, puis lancez la tâche :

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

Vérifiez ensuite la tâche avec l’`id` de la réponse :

```sh Terminal
curl https://api.dev.runwayml.com/v1/tasks/YOUR_TASK_ID \
  -H "Authorization: Bearer $RUNWAYML_API_SECRET" \
  -H "X-Runway-Version: 2024-11-06"
```

## 4. Transformer l’image en vidéo {#4-turn-the-image-into-a-video}

Utilisez l’image de l’étape 3 comme première image d’une vidéo.

### CLI (recommandée) {#video-cli}

Indiquez le fichier `penguin.png` de l’étape 3 et la CLI l’importe pour vous. Ce modèle vidéo prend en charge plusieurs points de terminaison : nous précisons donc `image-to-video` :

```sh Terminal
runway generate image-to-video --model seedance2_5_flash --prompt-image penguin.png --prompt-text "The penguin waddles to the edge of the ice and dives into the ocean with a splash" --ratio 960:960 --duration 5 -o penguin.mp4
```

La CLI attend la fin de la génération de la vidéo et l’enregistre sous `penguin.mp4`, en remplaçant tout fichier du même nom.

### Node {#video-node}

Enregistrez ce code sous `video.mjs` :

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

Lancez-le. Remplacez `IMAGE_URL` par le lien affiché à l’étape 3, en gardant les guillemets :

```sh Terminal
node --env-file=.env video.mjs "IMAGE_URL"
```

### Python {#video-python}

Enregistrez ce code sous `video.py` :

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

Lancez-le. Remplacez `IMAGE_URL` par le lien affiché à l’étape 3, en gardant les guillemets :

```sh Terminal
python video.py "IMAGE_URL"
```

### cURL {#video-curl}

Remplacez `IMAGE_URL` par le lien de l’image de la tâche terminée à l’étape 3, en gardant les guillemets :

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

## Étapes suivantes {#next-steps}

- [Utiliser l’API](/guides/using-the-api)
- [Modèles](/guides/models)
- [Tarifs](/guides/pricing)
- [Référence de l’API](/api)
- [CLI Runway](https://github.com/runwayml/cli)
