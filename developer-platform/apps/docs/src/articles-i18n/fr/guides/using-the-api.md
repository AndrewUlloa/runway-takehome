---
outdated: true
title: Utiliser l’API
summary: Chaque génération suit les trois mêmes étapes. Envoyez une requête, attendez la tâche, puis téléchargez le fichier.
type: concept
updated: 2026-12-30
related:
  - /guides/task-lifecycle: Ce que signifie chaque statut de tâche
  - /assets/inputs: Quels fichiers envoyer, et de quelle taille
  - /api-details/sdks: Attendre un résultat avec une seule méthode
---

## Le déroulement d’une requête {#how-a-request-works}

Vous envoyez un nom de modèle et ses entrées. L’API répond avec un ID de tâche, pas un fichier. Vous interrogez la tâche jusqu’à sa fin, puis vous téléchargez le résultat.

```states
# Vous envoyez
POST: Un modèle et ses entrées
# Runway travaille
ID de tâche: À interroger toutes les cinq secondes
# Vous téléchargez
output: Des liens valables 24 à 48 heures
```

Chaque requête HTTP contient trois éléments. Les SDK les ajoutent pour vous. [Authentification](/guides/authentication) explique la clé.

| | |
| --- | --- |
| Adresse | `https://api.dev.runwayml.com/v1` |
| `Authorization` | `Bearer` et votre clé, lue dans `RUNWAYML_API_SECRET` |
| `X-Runway-Version` | `2024-11-06` |

## Transformer une image en vidéo {#turn-an-image-into-a-video}

Envoyez un lien vers l’image dans `promptImage` et décrivez le mouvement dans `promptText`. Cet exemple utilise Seedance 2.5.

::sample image-link-to-video

## Envoyer un fichier plutôt qu’un lien {#send-a-file-instead-of-a-link}

Pour une image sur votre disque, envoyez le fichier lui-même sous forme d’URI de données. Il peut atteindre 5 Mo une fois encodé. Au-delà, [importez-le d’abord](/assets/uploads).

::sample image-file-to-video

## Partir d’un simple texte {#start-from-text-alone}

Sans image, utilisez `POST /v1/text_to_video`. N’envoyez pas `promptImage`, que seul `POST /v1/image_to_video` accepte et qu’il exige.

::sample home-text-to-video

## Créer une image à partir de références {#make-an-image-from-references}

Donnez un `tag` à chaque image de référence, puis nommez-la dans le prompt avec un `@`. Ici, une image est le sujet et l’autre donne le style.

::sample image-with-references

Une référence peut aussi être un fichier. Une image sans étiquette guide quand même le style du résultat.

::sample image-with-file-reference

## Indiquer à quoi sert une requête {#say-what-a-request-was-for}

Ajoutez un en-tête `X-Runway-Tags`, comme `team:growth,env:prod`, pour répartir ensuite vos crédits par équipe ou par environnement. Consultez [Étiquettes de requête](/usage/request-tags).
