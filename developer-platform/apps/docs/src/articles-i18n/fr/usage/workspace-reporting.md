---
outdated: true
title: Rapports de l’espace de travail
summary: Exportez l’utilisation, les membres et les journaux d’audit de l’application Runway pour chaque espace de travail que vous gérez.
type: guide
updated: 2026-12-30
related:
  - /usage/request-tags: Suivre plutôt l’utilisation de l’API
  - /guides/enterprise: Obtenir l’accès
  - /errors/errors: Gérer un 429
---

> [!INFO] Pour les offres Enterprise
> Les autres projets reçoivent un `401`.

## Ce que vous pouvez exporter {#what-you-can-export}

| | |
| --- | --- |
| Utilisation | Une ligne par génération, avec son auteur et son coût |
| Membres | Une ligne par personne dans chaque espace de travail |
| Journal d’audit | Connexions, changements de membres, téléchargements, partages et facturation |

Ces données concernent l’application Runway. Pour les dépenses de votre projet API, utilisez les [étiquettes de requête](/usage/request-tags). Les deux ont des crédits distincts.

## Connecter votre espace de travail {#connect-your-workspace}

1. Dans le portail développeur, ouvrez **Gérer**, puis **Connexions**, et créez un code.
2. Collez le code dans l’application Runway.

Si vous vous connectez en votre nom, vous voyez tous les espaces de travail dont vous êtes administrateur. Si vous connectez un espace de travail, vous ne voyez que lui. Sans connexion, les requêtes renvoient un `400`.

## Exporter un mois d’utilisation {#export-a-month-of-usage}

`from` est inclus, `to` ne l’est pas.

::sample month-of-usage

::sample workspace-usage-response

- **Enregistrez `transactionId`** et mettez la ligne à jour si vous le revoyez. Il ne change jamais, mais `status` peut changer.
- **Additionnez `credits`** pour obtenir le coût réel. Un remboursement est une ligne à part, avec un nombre négatif.
- **Regroupez par `userId`,** car `email` est vide après la suppression d’un compte.
- **Attendez-vous à `null`** dans `taskId` pour App Studio, et dans `projectId` pour les travaux plus anciens.

`projectId` désigne un projet de l’application Runway, pas votre projet API.

## Lire toutes les pages {#read-every-page}

Chaque réponse contient jusqu’à 100 lignes. Tant que `hasMore` vaut `true`, renvoyez `nextCursor` dans `cursor` avec les mêmes filtres. Les exemples le font pour vous.

## Choisir les espaces de travail {#choose-workspaces}

Envoyez jusqu’à 50 ID dans `workspaceIds`. Un seul ID erroné renvoie un `400` : une faute de frappe ne peut donc pas masquer des lignes d’un rapport. Si vous avez connecté plusieurs organisations, ajoutez aussi `organizationId`.

::sample usage-for-workspaces

## Totaliser les crédits par espace de travail {#total-the-credits-for-each-workspace}

::sample roll-up-usage

::sample usage-totals-response

Regroupez de la même façon par `projectId`, `userId` ou `tool`.

## Lister les membres {#list-members}

Vous obtenez toutes les personnes dans leur état actuel, y compris les invitations en attente et les personnes retirées.

::sample member-snapshot

::sample workspace-members-response

| status | deactivationReason | Signification |
| --- | --- | --- |
| `active` | `null` | Un membre |
| `invited` | `null` | N’a pas encore accepté |
| `deactivated` | `removed` | A été retiré |
| `deactivated` | `invite_ended` | L’invitation a été refusée ou retirée |
| `deactivated` | `suspended` | Son compte Runway est suspendu |

Une personne présente dans trois espaces de travail a trois lignes. `lastActiveDate` est le dernier jour où elle a utilisé Runway, où que ce soit, pas sa dernière connexion.

## Lire le journal d’audit {#read-the-audit-log}

L’événement le plus récent arrive en premier. Filtrez avec 50 `actions` au plus, ou 50 `actorEmails` au plus.

::sample audit-log-filter

::sample audit-log-response

## Lire un événement {#read-one-event}

::sample audit-log-event

::sample audit-event-response

`metadata` varie selon l’action : vérifiez qu’un champ existe avant de l’utiliser. Un `404` peut signifier que l’événement est hors de vos espaces de travail.

## L’exécuter chaque nuit {#run-it-every-night}

Demandez un jour entier à la fois. La fin d’un jour est le début du suivant : aucune ligne ne compte donc deux fois.

::sample usage-for-one-day

Les membres n’ont pas de date. Remplacez votre copie à chaque fois, et gardez les anciennes si vous voulez voir les changements.

## Limites et erreurs {#limits-and-errors}

Chaque point de terminaison accepte 10 requêtes en 10 secondes.

| Statut | Cause |
| --- | --- |
| `400` | Un filtre erroné, aucune connexion, ou un espace de travail que vous ne gérez pas |
| `401` | Une clé erronée, ou une offre qui n’est pas Enterprise |
| `404` | L’événement d’audit n’existe pas, ou vous ne pouvez pas le voir |
| `429` | Trop de requêtes. Patientez, puis réessayez. |
