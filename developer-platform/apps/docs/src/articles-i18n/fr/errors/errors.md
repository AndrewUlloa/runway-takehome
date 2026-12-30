---
title: Codes d’erreur HTTP
summary: Comprenez les codes d’erreur et les réponses HTTP de Runway Dev. Résolvez les erreurs courantes et apprenez à gérer correctement les exceptions de l’API.
type: reference
updated: 2026-12-30
related:
  - /errors/troubleshooting: Corriger un 400 ou un 401 étape par étape
  - /errors/task-failures: Quand la tâche a démarré puis échoué
  - /guides/limits: Que faire en cas de 429
---

Notre API peut renvoyer différentes erreurs. Ce tableau indique à quoi vous attendre, pourquoi, et si vous pouvez réessayer la requête sans risque.

| Statut HTTP | Description | Nouvelle tentative possible ? |
| - | - | - |
| 400 | L’une des entrées de la requête pose problème. La réponse JSON contient un membre `error` avec une explication lisible du problème. | Non |
| 401 | La clé API fournie n’est pas valide. | Non |
| 404 | Les requêtes renvoient une erreur 404 lorsque la ressource référencée n’est pas disponible | Non |
| 405 | Ce code est renvoyé si un point de terminaison est appelé avec une méthode HTTP qu’il ne prend pas en charge. | Non |
| 429 | Ce code est renvoyé si le client envoie trop de requêtes à l’API sur une période donnée. Il peut aussi l’être lorsque les limites d’une intégration sont atteintes. | Oui |
| 502 | Cette erreur est renvoyée lorsque Runway déleste une partie de la charge | Oui |
| 503 | Cette erreur est renvoyée lorsque Runway déleste une partie de la charge | Oui |
| 504 | Cette erreur est renvoyée lorsque Runway est surchargé et ne peut pas traiter la requête | Oui |

Lorsque vous réessayez une requête après une erreur, mettez en place un [backoff exponentiel](https://en.wikipedia.org/wiki/Exponential_backoff) et une gigue. Pour cela, ajoutez un délai aléatoire allant jusqu’à 50 % à l’intervalle entre les tentatives : vous évitez ainsi les [afflux simultanés de requêtes](https://en.wikipedia.org/wiki/Thundering_herd_problem).

Remarque : les [SDK de Runway](/api-details/sdks) gèrent automatiquement les nouvelles tentatives.
