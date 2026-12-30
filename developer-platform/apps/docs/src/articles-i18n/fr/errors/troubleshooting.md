---
outdated: true
title: Dépannage
summary: Trouvez le message reçu, puis corrigez la clé, l’adresse ou le fichier.
type: guide
updated: 2026-12-30
related:
  - /errors/errors: Tous les codes de statut
  - /errors/task-failures: Quand la tâche a démarré puis échoué
  - /assets/inputs: Formats et tailles acceptés
---

## 401 Unauthorized {#401-unauthorized}

Vérifiez ces points dans l’ordre :

1. `RUNWAYML_API_SECRET` est définie là où votre code s’exécute, pas seulement dans votre terminal.
2. La clé est complète. Elle commence par `key_`, suivi de 128 caractères, sans espace à la fin.
3. L’adresse est `api.dev.runwayml.com`. L’adresse `api.runwayml.com` est un autre service.
4. L’en-tête contient `Authorization: Bearer`, puis la clé.
5. La clé est toujours active dans [Clés API](/console/keys) et le compte n’est pas suspendu.

## 400 Bad Request {#400-bad-request}

La réponse liste chaque problème. `path` désigne le champ et `message` dit ce qui ne va pas.

::sample asset-error

Ici, le serveur qui héberge l’image l’a envoyée avec le type `application/octet-stream` : Runway n’a donc pas pu savoir qu’il s’agissait d’une image. Pour un champ imbriqué, `path` a plusieurs parties, comme `contentModeration` et `publicFigureThreshold`.

Les SDK lèvent `BadRequestError` dans ce cas. Avec TypeScript ou un vérificateur de types Python, vous en repérez la plupart avant d’exécuter le code.

## 402 Payment Required {#402-payment-required}

Votre organisation n’a plus de crédits : rien n’a été généré. [Ajoutez des crédits](/console/billing), puis renvoyez la requête. Ce statut est [proposé](/errors/errors#when-credits-run-out).

## Aucun modèle éligible {#no-eligible-model}

Un [Model Router](/model-routers) n’a trouvé aucun modèle qui convienne à la fois à ses réglages et à votre requête. L’erreur nomme les réglages qui ont écarté les modèles. Activez d’autres modèles ou augmentez le coût maximal d’une génération.

## Messages sur les fichiers {#messages-about-files}

| Message | Solution |
| --- | --- |
| Invalid data URI | Encodez le fichier avec une bibliothèque plutôt qu’à la main |
| Unsupported asset type | Utilisez un [format accepté](/assets/inputs) et indiquez-le dans l’URI de données |
| Invalid URL | Encodez les espaces et les caractères spéciaux |
| Only HTTPS URLs are allowed | Servez le fichier en `https://` |
| URLs must be hosted on a domain | Utilisez un nom de domaine, pas une adresse IP |
| Failed to fetch asset | Vérifiez que le serveur fonctionne et accepte les connexions extérieures |
| Received HTTP response code | Renvoyez `200`. Runway ne suit pas les redirections. |
| Timeout while fetching asset | Envoyez le fichier en moins de dix secondes, ou [importez-le](/assets/uploads) |
| Assets must use an approved Content-Type | Envoyez le vrai type, comme `image/jpeg` |
| Unsupported Content-Type | Convertissez le fichier dans un format accepté |
| Content-Length not provided | Envoyez la taille dans les en-têtes. Les flux sans taille ne fonctionnent pas. |
| Asset size exceeds the limit | Réduisez le fichier ou [importez-le](/assets/uploads) |
| Invalid asset dimensions | Gardez les deux côtés à 8 000 pixels au plus |
| Invalid asset aspect ratio | Recadrez le fichier. Le message indique les proportions acceptées. |

## Voir ce que voit Runway {#see-what-runway-sees}

Cette commande demande à votre serveur les en-têtes du fichier, comme le fait Runway.

::sample check-an-input-file-s-headers--curl

Vérifiez trois choses : le statut `200`, un `Content-Type` qui correspond au fichier et un `Content-Length` avec sa taille réelle.
