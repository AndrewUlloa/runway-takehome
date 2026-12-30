---
title: Générer avec un Model Router
summary: Appelez les points de terminaison Model Router de Runway avec un ID de configuration pour diriger la génération de vidéo, d’image ou d’audio vers le bon modèle. Lisez les métadonnées de la réponse, validez le routage par un essai à blanc HTTP et gérez les erreurs « aucun modèle éligible ».
type: guide
updated: 2026-12-30
related:
  - /model-routers/configuration: Modifier ce que le routeur peut choisir
  - /guides/task-lifecycle: Attendre le résultat
  - /errors/troubleshooting: Corriger une requête qui échoue
---

Une fois la [configuration créée](/model-routers/configuration), routez une génération en appelant le point de terminaison de votre modalité, avec l’ID de configuration dans le champ `configId` et un contenu `input` indépendant du modèle :

| Modalité | Point de terminaison |
| - | - |
| Vidéo | `POST /v1/generate/video` |
| Image | `POST /v1/generate/image` |
| Audio | `POST /v1/generate/audio` |

Le routeur retient les modèles éligibles pour cette modalité, en choisit un selon votre préférence d’optimisation, génère le résultat et le renvoie avec des métadonnées sur le modèle choisi.

## Générer une vidéo {#generate-video}

Transmettez l’ID de configuration dans le champ `configId` et placez les options de génération dans `input`. Vous n’indiquez pas de `model` : le routeur le choisit.

::sample router-video

**cURL**

Si vous n’êtes pas encore prêt à écrire du code, vous pouvez tester l’API avec cURL.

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

## Générer une image {#generate-image}

Même principe que pour la vidéo : `configId` et un objet `input`. Pour une image, les champs d’`input` comprennent `promptText`, `referenceImages` (facultatif), `aspectRatio`, `resolution` et `outputCount`. Consultez la [référence de l’API](/api/routed-image) pour le schéma complet.

::sample router-image

## Générer de l’audio {#generate-audio}

Pour l’audio, utilisez `POST /v1/generate/audio`. Définissez `input.type` sur `speech` (lit `promptText` comme un script), `audio` (traite `promptText` comme la description du son voulu) ou `music` (traite `promptText` comme la description d’une chanson ou d’un morceau instrumental). Les champs facultatifs dépendent du type : `voice` choisit la voix, `referenceAudios` et `loop` ne s’appliquent qu’à `audio`, et `duration` accepte de 0,5 à 30 secondes pour `audio`, ou un nombre entier de 3 à 600 secondes pour `music`. Consultez la [référence de l’API](/api/routed-audio).

::sample router-audio

## Comprendre la réponse {#understand-the-response}

Chaque réponse réussie contient des métadonnées décrivant la décision de routage, pour vous aider à déboguer et à comprendre le choix du modèle :

* Le **modèle** réellement utilisé.
* L’**ID de configuration** appliqué.
* La **préférence d’optimisation** en vigueur.
* Le **coût réel** de la génération, en crédits.

Vous êtes facturé pour le modèle choisi par le routeur, à son tarif standard. Consultez les [tarifs](/guides/pricing) de chaque modèle.

## Valider par un essai à blanc {#validate-with-a-dry-run}

Vous pouvez aujourd’hui effectuer un essai à blanc depuis l’API ou le portail développeur ; la prise en charge par les SDK arrive bientôt. Ces requêtes testent une décision de routage sans générer ni débiter de crédits. Appelez pour cela le point de terminaison de génération avec `dryRun: true` (avec curl ou tout client HTTP) :

::sample router-dry-run

Un essai à blanc renvoie des métadonnées de même forme qu’une vraie génération : le modèle qui serait utilisé, l’ID de configuration et la préférence appliqués, et un coût **estimé** aux tarifs en vigueur. Aucune ressource n’est générée, stockée ni renvoyée, et rien n’est facturé comme génération. Si la requête et la configuration devaient produire une [erreur « aucun modèle éligible »](#no-eligible-model), l’essai renvoie cette même erreur : vous voyez exactement ce que ferait un appel réel.

> [!NOTE] Astuce
> Les essais à blanc restent soumis aux limites de débit standard de l’API.

## Composer une boucle d’outils {#compose-a-tool-loop}

Un schéma fiable pour les agents et l’automatisation :

1. Créez ou mettez à jour une configuration avec `POST /v1/routers` (ou modifiez les réglages d’un ID existant).
2. Si vous le souhaitez, faites un essai à blanc HTTP avec `dryRun: true` sur le point de terminaison que vous utiliserez (`/v1/generate/video`, `/v1/generate/image` ou `/v1/generate/audio`), avec le même `input`.
3. Lisez `routing.model`, `routing.estimatedCost` et `routing.resolvedSettings`, puis ajustez la configuration ou l’entrée si le choix ou le coût ne convient pas.
4. Appelez le vrai point de terminaison de génération (`generate.video.create`, `generate.image.create` ou `generate.audio.create` dans le SDK, ou HTTP sans `dryRun`), puis attendez la tâche (`waitForTaskOutput` / `wait_for_task_output`, ou interrogez `GET /v1/tasks/:id`).
5. En cas d’erreur [aucun modèle éligible](#no-eligible-model), élargissez la liste d’autorisation, relevez le plafond de crédits de la modalité ou assouplissez le format ou la durée, puis refaites un essai.

Gardez des contenus identiques entre l’essai et l’appel réel, à l’exception de `dryRun`, pour que la décision vérifiée corresponde à ce qui vous est facturé.

## Aucun modèle éligible {#no-eligible-model}

Une requête peut échouer si aucun modèle ne satisfait à la fois les contraintes de la configuration et la requête. L’erreur indique la ou les contraintes qui ont éliminé tous les modèles, par exemple un nombre maximal de crédits par génération incompatible avec la durée demandée.

Pour y remédier, ajustez les contraintes de la configuration dans le portail développeur, généralement en activant d’autres modèles ou en augmentant le nombre maximal de crédits par génération pour cette modalité. Consultez [Configurer un Model Router](/model-routers/configuration) pour les réglages disponibles.
