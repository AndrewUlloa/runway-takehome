---
title: Guide de prise en main de l’API
summary: Apprenez à générer des vidéos par IA avec Runway Dev. Suivez notre guide étape par étape pour intégrer à vos applications les modèles de Runway et d’autres laboratoires de premier plan, dont ByteDance, Kling, OpenAI et Alibaba.
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: Ce que signifie chaque statut de tâche
  - /assets/inputs: Quels fichiers envoyer, et de quelle taille
  - /api-details/sdks: Attendre un résultat avec une seule méthode
---

Avant de commencer, vous devez créer un [compte Runway Dev](/guides/setup).

## Communiquer avec l’API {#talking-to-the-api}

Vous pouvez tester votre code dans le [Playground](/playground) ou suivre les exemples ci-dessous pour commencer.

**Générer une vidéo**

Dans cet exemple, nous utilisons le modèle `seedance2_5` pour générer une vidéo à partir d’une image, avec le prompt `A timelapse on a sunny day with clouds flying by`. Dans votre application, remplacez `promptImage` par l’URL d’une image et `promptText` par votre propre prompt.

**Node**

Commencez par installer le SDK Runway, avec npm :

```sh Terminal
npm install --save @runwayml/sdk
```

Dans votre code, vous pouvez maintenant importer le SDK et envoyer des requêtes :

::sample image-link-to-video

**Python**

Commencez par installer le SDK Runway, avec pip :

```sh Terminal
pip install runwayml
```

Dans votre code, vous pouvez maintenant importer le SDK et envoyer des requêtes :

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

Si vous n’êtes pas encore prêt à écrire du code, vous pouvez tester l’API avec cURL.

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

Cette commande lance une tâche image vers vidéo avec le modèle « seedance2_5 ». Une réponse JSON contenant l’ID de la tâche s’affiche dans votre terminal ; utilisez-le pour récupérer l’état de la tâche.

### Téléverser des images encodées en base64 sous forme d’URI de données {#uploading-base64-encoded-images-as-data-uris}

Vous pouvez aussi téléverser des images encodées en base64 (sous forme d’URI de données) au lieu d’indiquer une URL externe. C’est utile si vous travaillez avec un fichier local et voulez éviter un aller-retour réseau supplémentaire.

Pour cela, passez la chaîne de l’image encodée en base64 sous forme d’URI de données dans le champ `promptImage`, à la place d’une URL. Pour les types de fichiers et les limites de taille, consultez la page [Entrées](/assets/inputs).

::sample image-file-to-video

### Texte vers vidéo (sans image d’entrée) {#text-to-video-without-an-input-image}

Seedance 2.5 génère aussi des vidéos à partir de texte seul, sans image d’entrée. Envoyez les requêtes en texte seul à `POST /v1/text_to_video` (`client.textToVideo` en Node, `client.text_to_video` en Python). `POST /v1/image_to_video` exige `promptImage`.

::sample home-text-to-video

**Générer des images**

Dans cet exemple, nous utilisons le modèle `gen4_image` pour générer une image de la tour Eiffel dans le style du tableau La Nuit étoilée. Pour cela, nous transmettons des images de référence de la tour Eiffel et de La Nuit étoilée, et indiquons dans `promptText` que la tour doit être rendue dans le style du tableau. Le prompt peut désigner une image de référence par une mention @ suivie de son `tag`.

::sample image-with-references

**cURL**

Si vous n’êtes pas encore prêt à écrire du code, vous pouvez tester l’API avec cURL.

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

### Téléverser des images encodées en base64 sous forme d’URI de données {#uploading-base64-encoded-images-as-data-uris-1}

Vous pouvez aussi téléverser des images encodées en base64 (sous forme d’URI de données) au lieu d’indiquer une URL externe. C’est utile si vous travaillez avec un fichier local et voulez éviter un aller-retour réseau supplémentaire.

Pour cela, passez la chaîne de l’image encodée en base64 sous forme d’URI de données dans l’`uri` d’un objet `referenceImage`, à la place d’une URL. Pour les types de fichiers et les limites de taille, consultez la page [Entrées](/assets/inputs).

Dans cet exemple, nous utilisons le modèle `gen4_image` pour générer l’image d’un lapin face à la caméra. Nous fournissons une image de référence d’un lapin, désignée par une mention @ dans `promptText`, ainsi qu’une image de référence sans étiquette dont le modèle reprendra le style.

::sample image-with-file-reference

## Étiquettes de requête {#request-tags}

Vous pouvez définir des étiquettes personnalisées avec l’en-tête `X-Runway-Tags` pour attribuer les crédits d’une requête à une équipe, un environnement ou un projet, par exemple.

```sh Étiquettes de requête
-H "X-Runway-Tags: team:growth,env:prod"
```

Dans le SDK, transmettez cet en-tête dans les options de la requête (`headers` en Node, `extra_headers` en Python). Consultez [Étiquettes de requête](/usage/request-tags) pour les règles et pour retrouver ces étiquettes dans l’utilisation des crédits.

## Ressources supplémentaires {#additional-resources}

* **[Dépôt Runway Skills](https://github.com/runwayml/skills)** - outils, exemples de code et skills d’agent pour Runway Dev
