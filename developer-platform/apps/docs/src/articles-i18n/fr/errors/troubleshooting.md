---
title: Guide de dépannage de l’API
summary: Déboguez votre intégration Runway Dev. Ce guide de dépannage propose des solutions aux problèmes courants, aux messages d’erreur et aux difficultés d’intégration.
type: guide
updated: 2026-12-30
related:
  - /errors/errors: Tous les codes de statut
  - /errors/task-failures: Quand la tâche a démarré puis échoué
  - /assets/inputs: Formats et tailles acceptés
---

## Dépannage des ressources {#troubleshooting-assets}

Lorsque vous envoyez une ressource inutilisable, l’API peut renvoyer une réponse `400 Bad Request`. Avec les SDK, une `BadRequestError` est [levée dans Node](https://github.com/runwayml/sdk-node?tab=readme-ov-file#handling-errors) ou [levée en Python](https://github.com/runwayml/sdk-python?tab=readme-ov-file#handling-errors).

Le message du corps de la réponse contient deux informations utiles : le champ concerné par l’erreur (par exemple `promptImage`) et la raison de l’échec.

### Échecs courants {#common-failures}

#### Vous recevez une réponse `401 Unauthorized` {#youre-receiving-a-401-unauthorized-response}

Si vous utilisez [nos SDK](/api-details/sdks), votre clé API n’est peut-être pas définie. Vérifiez que vous la fournissez avec la variable d’environnement `RUNWAYML_API_SECRET` ou en argument du constructeur du client du SDK RunwayML.

Vérifiez ensuite le format de votre clé API. Elle commence par `key_`, suivi de 128 caractères hexadécimaux (`/^key_[0-9a-f]{128}$/` en expression régulière). Assurez-vous qu’aucun espace ne se trouve à la fin.

Si vous n’utilisez pas nos SDK :

1. Vérifiez d’abord le nom d’hôte. Vos requêtes doivent utiliser `api.dev.runwayml.com`, et non `api.runwayml.com`.
2. Assurez-vous de transmettre la clé dans l’en-tête `Authorization`, sous la forme `Authorization: Bearer key_0123456789abcdef`.

Autres raisons possibles du refus d’une clé API avec une réponse 401 :

* La clé a été désactivée dans le portail développeur
* Le compte associé à la clé a été suspendu

#### Vous recevez une réponse `400 Bad Request` {#youre-receiving-a-400-bad-request-response}

Cela signifie que l’entrée fournie est incorrecte.

> [!NOTE] Astuce
> Ce problème est bien plus rare si vous utilisez [nos SDK](/api-details/sdks) dans un projet TypeScript, ou dans un projet Python vérifié avec [mypy](https://mypy-lang.org/) ou [ty](https://docs.astral.sh/ty/). Nos SDK sont fortement typés : le vérificateur de types peut détecter les erreurs.

Commencez par examiner la réponse. Dans le portail développeur, cliquez sur « Manage » en haut, puis sur « Request History », et sélectionnez la requête en échec. Les réponses d’erreur 400 Bad Request contiennent généralement une description de chaque erreur.

#### Une requête Model Router renvoie une erreur « aucun modèle éligible » {#a-model-router-request-returns-a-no-eligible-model-error}

Lorsque vous passez par un [Model Router](/model-routers), la requête peut échouer si aucun modèle ne satisfait à la fois les contraintes de la configuration et la requête. L’erreur indique la ou les contraintes qui ont éliminé tous les modèles, par exemple un nombre maximal de crédits par génération incompatible avec la durée demandée.

Pour y remédier, ajustez les contraintes de la configuration dans le portail développeur, généralement en activant d’autres modèles ou en augmentant le nombre maximal de crédits par génération. Consultez [Configurer un Model Router](/model-routers/configuration) pour les réglages disponibles.

Voici le détail d’un exemple d’erreur :

::sample asset-error

1. Le **tableau issues** répertorie chaque problème rencontré lors de l’examen de votre requête.
2. Le **code d’erreur** indique le type de problème. Ici, il s’agit d’une erreur personnalisée, et non d’un problème de structure de l’entrée.
3. Le **chemin d’erreur** indique l’emplacement de l’erreur. Le chemin `["promptImage"]` signale un problème avec le paramètre `promptImage`. Le chemin `["contentModeration","publicFigureThreshold"]` désignerait le champ `publicFigureThreshold` imbriqué dans `contentModeration`.
4. Le **message d’erreur** explique le problème. Ici, Runway a tenté de récupérer l’URL d’image de `promptImage` par une requête HTTP, mais le serveur a renvoyé un en-tête de réponse `Content-Type` non pris en charge.

### Raisons d’erreur courantes {#common-error-reasons}

| | |
| --- | --- |
| `Invalid data URI.` | L’URI de données fournie est mal formée et n’a pas pu être analysée. Utilisez une bibliothèque pour encoder l’URI. |
| `Unsupported asset type. Data URIs must include the content type of the value they encode.` | Votre URI de données indique un type de média non pris en charge. Consultez la liste des [types de médias pris en charge](/assets/inputs#type-specific-requirements). |
| `Invalid URL` | Vous avez fourni une URL non standard, impossible à analyser. |
| `Only HTTPS URLs are allowed.` | Toutes les URL doivent commencer par `https://`. Vous ne pouvez pas utiliser `http://` ni d’autres schémas comme `ftp://`. |
| `URLs must be hosted on a domain.` | Vous ne pouvez pas fournir une URL pointant vers une adresse IP. Par exemple, `https://11.22.33.44/foo/bar` serait refusée. Créez plutôt un enregistrement A ou AAAA pour votre domaine, pointant vers l’adresse IP de votre hôte (ici, un enregistrement A pointant vers `11.22.33.44`). Veillez à configurer HTTPS sur l’hôte de cet enregistrement. |
| `Failed to fetch asset. The URL may be incorrect or the server hosting the asset may be down.` | Lors de la récupération de la ressource, nous avons rencontré un problème de connexion autre que HTTP : DNS, connexion TCP, TLS, erreur de protocole ou connexion fermée de façon inattendue. Vérifiez que l’URL fonctionne et que les connexions ne sont pas refusées. |
| `Failed to fetch asset. Received HTTP response code "..."` | Lors de la récupération de la ressource, nous n’avons pas reçu de code d’état 200. Le code reçu est indiqué dans la raison. Notez que nous ne suivons pas les redirections (via l’en-tête de réponse HTTP `Location`). |
| `Timeout while fetching asset.` | Le téléchargement de la ressource fournie a pris plus de dix secondes. |
| `Assets must use an approved Content-Type response header. We received application/octet-stream, which is not allowed.` | Votre serveur a renvoyé `application/octet-stream` dans l’en-tête de réponse HTTP `Content-Type`, ce qui n’est pas autorisé. Consultez la liste des [types de médias pris en charge](/assets/inputs#type-specific-requirements). |
| `Unsupported Content-Type response header: "...".` | Votre serveur a renvoyé une valeur non prise en charge dans l’en-tête de réponse HTTP `Content-Type` ; elle est indiquée dans la réponse. Consultez la liste des [types de médias pris en charge](/assets/inputs#type-specific-requirements). |
| `Content-Length not provided` | Votre serveur n’a pas indiqué d’en-tête de réponse HTTP `Content-Length`. La longueur est obligatoire : les réponses en streaming de longueur inconnue ne sont pas prises en charge. |
| `Asset size exceeds XX.XMB.` | Votre serveur a indiqué un en-tête de réponse HTTP `Content-Length` supérieur à la taille maximale pour ce type de ressource. Cette erreur peut aussi survenir si le nombre d’octets renvoyés ne correspond pas à la valeur de `Content-Length`. La taille maximale est précisée dans la raison et dans la documentation sur les [entrées](/assets/inputs). |
| `Asset size exceeds XX.XMB.` | Votre serveur a indiqué un en-tête de réponse HTTP `Content-Length` supérieur à la taille maximale pour ce type de ressource. La taille maximale est précisée dans la raison. |
| `Invalid asset dimensions. Height and width must not exceed 8000px. Got XXxYY.` | L’un des côtés de la ressource fournie dépasse 8000px. Chaque côté doit mesurer moins de 8000px. |
| `Invalid asset aspect ratio. width / height ratio must be between XX and YY. Got ZZ.` | Le rapport largeur/hauteur de la ressource doit être compris entre XX et YY. Le rapport calculé figure dans la raison sous la forme ZZ. |

### Déboguer les échecs {#debugging-failures}

Vous pouvez rechercher la cause de nombreux échecs courants en simulant notre requête vers votre ressource. Pour cela, nous allons exécuter une commande cURL sur l’URL de la ressource. Dans cet exemple, nous utilisons `https://example.com/assets/image.jpg`.

::sample check-an-input-file-s-headers--curl

Vous obtiendrez un résultat semblable à ceci :

```text Réponse
% curl "https://example.com/assets/image.jpg" \
   -I \
   -H "User-Agent: RunwayML API/1.0"
HTTP/2 200
content-type: image/jpg
content-length: 123456
vary: Accept-Encoding
cache-control: max-age=14400
accept-ranges: bytes
alt-svc: h3=":443"; ma=86400
```

1. Votre serveur doit renvoyer un code d’état `200`.
2. Assurez-vous de renvoyer un `Content-Type` accepté.
3. Un `Content-Length` indiquant la taille exacte du fichier doit être fourni.
