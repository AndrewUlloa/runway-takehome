---
title: Exécuter un Workflow
summary: Exécutez un Workflow Runway publié en une seule requête API. Définissez les entrées par ID de nœud, attendez la fin de l’exécution, puis lisez les sorties, les erreurs par nœud et le coût.
type: guide
updated: 2026-12-30
related:
  - /workflows/publishing: Obtenir l’ID
  - /errors/task-failures: Chercher le code d’échec d’un nœud
  - /assets/outputs: Enregistrer les fichiers
---

Une fois le [Workflow publié](/workflows/publishing), exécutez-le en appelant `POST /v1/workflows/{id}` avec l’ID de version (l’**Endpoint ID** du portail développeur). La requête lance une exécution et renvoie son ID. Interrogez ensuite `GET /v1/workflow_invocations/{id}`, ou utilisez la fonction d’attente du SDK, jusqu’à la fin. `GET /v1/tasks/{id}` ne renvoie pas les exécutions de Workflows.

## Trouver les ID des nœuds d’entrée {#find-the-input-node-ids}

Une requête définit une entrée par son ID de nœud et la clé de sortie de ce nœud : `prompt` pour le texte, et `image`, `video` ou `audio` pour les médias.

La page de la version, dans le portail développeur, liste l’ID de nœud de chaque entrée exposée. Vous pouvez aussi les lire dans `GET /v1/workflows/{id}`, qui renvoie le graphe publié. Une entrée est exposée sauf si elle porte `exposedToApp: false`, et la clé est le nom indiqué sous `nodeOutputs` :

::sample workflow-input-node

## Lancer un Workflow {#run-a-workflow}

Transmettez vos valeurs dans `nodeOutputs`. Les entrées omises utilisent la valeur enregistrée dans le graphe.

| Valeur | Proportions | Usage |
| - | - | - |
| Primitive | `{ "type": "primitive", "value": … }` | Entrées de texte |
| Médias | `{ "type": "image" \| "video" \| "audio", "uri": … }` | Images, vidéo et audio. `uri` accepte une URL HTTPS, une URI de téléversement Runway ou une [URI de données](/assets/inputs) base64 de 5 Mo au plus. |

L’API ne rejette pas un ID de nœud ou une clé qui ne correspond à aucune entrée ; l’exécution utilise alors la valeur enregistrée. Copiez les ID depuis la page de la version.

::sample run-workflow-guide

Par défaut, les fonctions d’attente abandonnent au bout de 10 minutes. Un graphe avec plusieurs étapes vidéo peut durer plus longtemps ; indiquez alors un `timeout` plus long, en millisecondes en Node, en secondes en Python. En cas de dépassement, elles lèvent `WorkflowInvocationTimedOutError` en Node et `WorkflowInvocationTimeoutError` en Python ; l’exécution continue, et vous pouvez toujours l’interroger.

## État de l’exécution {#invocation-status}

| Statut | Signification |
| - | - |
| `PENDING` | L’exécution est en file d’attente. |
| `THROTTLED` | L’exécution est en file d’attente et n’a pas commencé. Traitez-la comme `PENDING`. |
| `RUNNING` | Le graphe est en cours d’exécution. `progress` passe de 0 à 1. |
| `SUCCEEDED` | Plus aucun nœud ne peut s’exécuter. Certains peuvent néanmoins avoir échoué ou été ignorés : consultez [Exécutions partielles](#partial-runs). |
| `FAILED` | L’exécution s’est arrêtée entièrement, en général parce que le graphe n’a pas pu démarrer. Lisez `failure` et, s’il est présent, `failureCode`. |

N’interrogez pas l’API plus d’une fois toutes les cinq secondes. Les fonctions d’attente du SDK renvoient le résultat en cas de réussite et lèvent `WorkflowInvocationFailedError` en cas d’échec.

## Exécutions partielles {#partial-runs}

Une exécution réussit dès que plus aucun nœud ne peut s’exécuter. Un nœud peut donc échouer, par exemple à cause d’un prompt modéré ou d’une panne de fournisseur, alors que l’exécution réussit. Les nœuds en aval d’un échec ne s’exécutent pas, ni ceux à qui il manque une entrée obligatoire. Ne vous fiez pas au seul `status` : vérifiez `nodeErrors` et la présence, dans `output`, de tous les nœuds attendus.

::sample workflow-partial-run

`nodeErrors` ne liste que les nœuds en échec, et non ceux ignorés ensuite. `failureCode` utilise les mêmes codes que les [échecs de tâches](/errors/task-failures) et peut être absent.

## Lire les sorties {#read-the-outputs}

`output` associe à chaque ID de nœud un tableau d’URL, pour les sorties exposées à la publication. Pendant l’exécution, il contient les nœuds exposés déjà terminés.

Ces URL expirent dans un délai de 24 à 48 heures. Récupérez à nouveau l’exécution pour obtenir de nouvelles URL, et téléchargez les fichiers dans votre propre stockage au lieu d’exposer ces URL dans votre produit. Consultez [Sorties](/assets/outputs).

## Cost {#cost}

Une exécution consomme vos crédits Runway Dev, et non ceux de votre espace de travail Runway. Chaque nœud exécuté est facturé à son propre prix, sans supplément pour le Workflow. Une fois tous les nœuds terminés, `cost.credits` indique le total d’une exécution `SUCCEEDED` ou `FAILED`. Il est omis jusque-là ; s’il manque, récupérez à nouveau l’exécution. Consultez les [tarifs](/guides/pricing) des modèles.

## Étiquettes de requête {#request-tags}

Vous pouvez définir des étiquettes personnalisées avec l’en-tête `X-Runway-Tags` pour attribuer les crédits de l’exécution à une équipe, un environnement ou un projet. Chaque génération lancée par le Workflow en hérite. Consultez [Étiquettes de requête](/usage/request-tags).

## Annuler une exécution {#cancel-an-invocation}

Pour arrêter une exécution `RUNNING`, appelez `DELETE /v1/tasks/{id}` avec son ID, ou `client.tasks.delete()` dans les SDK. Aucun nouveau nœud ne démarre, mais ceux déjà lancés ou en file d’attente s’exécutent et sont facturés.

## Erreurs {#errors}

* `POST /v1/workflows/{id}` renvoie `404` si la version n’existe pas, a été supprimée ou a été publiée dans un autre projet que celui de votre clé API.
* `POST /v1/workflows/{id}` renvoie `400` si un nœud du graphe publié utilise un modèle qui n’est plus disponible. Remplacez le nœud dans l’application Runway et publiez une nouvelle version.
* `POST /v1/workflows/{id}` renvoie `400` si un média d’entrée ne peut pas être récupéré ou dépasse les [limites d’entrée](/assets/inputs).
* `GET /v1/workflow_invocations/{id}` renvoie `404` si l’exécution n’existe pas, a été annulée ou a été supprimée. Il n’existe pas d’état `CANCELLED` à surveiller.

Consultez [Erreurs HTTP](/errors/errors) pour les codes que tout point de terminaison peut renvoyer.

## Référence {#reference}

- [Référence de l’API Workflows](/api/run-workflow) : consultez les schémas complets de requête et de réponse dans l’explorateur interactif.
