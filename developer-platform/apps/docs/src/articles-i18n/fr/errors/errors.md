---
outdated: true
title: Erreurs HTTP
summary: Relancez les 429, 502, 503 et 504 après un délai. Pour tout le reste, corrigez la requête.
type: reference
updated: 2026-12-30
related:
  - /errors/troubleshooting: Corriger un 400 ou un 401 étape par étape
  - /errors/task-failures: Quand la tâche a démarré puis échoué
  - /guides/limits: Que faire en cas de 429
---

## Tous les codes {#every-code}

| Statut | Signification | Réessayer ? |
| --- | --- | --- |
| `400` | Quelque chose ne va pas dans la requête. Le champ `error` précise quoi. | Non |
| `401` | La clé est absente, mal saisie ou désactivée. | Non |
| `402` | Votre organisation n’a plus de crédits. [Ajoutez des crédits](/console/billing). Statut proposé. | Non |
| `404` | Il n’y a rien à cette adresse, ou l’élément a été supprimé. | Non |
| `405` | L’adresse n’accepte pas cette méthode, comme `GET`. | Non |
| `429` | Vous avez envoyé trop de requêtes ou atteint votre limite quotidienne. | Oui |
| `502` | Runway refuse des requêtes pour protéger le service. | Oui |
| `503` | Runway refuse des requêtes pour protéger le service. | Oui |
| `504` | Runway est trop sollicité pour répondre à temps. | Oui |

## Bien réessayer {#retry-the-right-way}

1. Attendez une seconde avant le premier nouvel essai, puis doublez l’attente à chaque fois.
2. Ajoutez un délai aléatoire, jusqu’à la moitié de l’attente. Sans lui, tous vos serveurs réessaient au même moment.
3. Arrêtez après quelques essais et expliquez à la personne ce qui s’est passé.

Les [SDK](/api-details/sdks) le font pour vous.

## Quand les crédits sont épuisés {#when-credits-run-out}

Nous proposons `402` pour un solde vide, car la documentation de Runway ne nomme pas encore de statut pour ce cas. Ne relancez pas la requête. [Ajoutez des crédits](/console/billing), ou activez le [rechargement automatique](/usage/autobilling) pour que cela ne se reproduise pas.
