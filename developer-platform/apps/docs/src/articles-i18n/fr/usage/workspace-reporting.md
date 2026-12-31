---
title: Exporter l’utilisation, les membres et les journaux d’audit de l’espace de travail
summary: Récupérez l’utilisation des crédits par génération, un instantané des membres et l’historique des journaux d’audit des espaces de travail Runway administrés par votre organisation. Utilisez l’API pour la refacturation, le rapprochement des licences, les pipelines d’audit et les revues de sécurité.
type: guide
updated: 2026-12-30
related:
  - /usage/request-tags: Suivre plutôt l’utilisation de l’API
  - /guides/enterprise: Obtenir l’accès
  - /errors/errors: Gérer un 429
---

> [!NOTE] Forfaits Enterprise uniquement
> Ces points de terminaison ne fonctionnent que pour les organisations dotées d’un forfait Enterprise. Les requêtes de tout autre projet renvoient `401`.

Quatre points de terminaison portent sur les espaces de travail Runway associés à votre projet API : une ligne par génération avec son coût en crédits, une ligne par membre avec son rôle et son statut, et les entrées des journaux d’audit, en liste ou une par une avec tous leurs détails.

Voici les usages les plus courants :

* Refacturer les crédits au client ou au centre de coûts qui les a dépensés.
* Vérifier qui occupe une licence et repérer les personnes dont l’accès aurait dû être retiré.
* Alimenter vos outils de journalisation et de sécurité avec les événements d’audit.
* Extraire l’historique complet de l’activité Runway pour une revue de sécurité.

Pour une question ponctuelle, utilisez l’application web : [Enterprise Analytics](https://help.runwayml.com/hc/en-us/articles/27339017751699-Enterprise-Analytics) et [Enterprise Audit Logs](https://help.runwayml.com/hc/en-us/articles/53089650822803-Enterprise-Audit-Logs) permettent de filtrer à l’écran et d’exporter en CSV. L’API sert à maintenir une synchronisation sans intervention humaine.

`/v1/organization/usage` est différent : il indique ce que ce projet API a dépensé pour ses propres appels. Les crédits de l’application web et ceux de l’API sont [distincts](https://help.runwayml.com/hc/en-us/articles/50683115755155-Runway-API-FAQs). Pour étiqueter les dépenses de l’API et les ventiler par équipe ou par campagne, consultez [Étiquettes de requête](/usage/request-tags).

> [!NOTE] Astuce
> Pour la définition exacte des paramètres et des champs, consultez la [référence de l’API](/api).

## Avant de commencer {#before-you-start}

Le projet API doit être [associé à un compte Runway](https://help.runwayml.com/hc/en-us/articles/50682640721555-Linking-Developer-and-Web-App-accounts) : générez un code à usage unique dans le portail développeur, sous Manage → Connections, puis collez-le dans l’application web.

La personne qui crée l’association détermine ce que le projet API peut lire :

* Une association créée par une personne couvre tous les espaces de travail de l’organisation dont elle est [administratrice](https://help.runwayml.com/hc/en-us/articles/43200006470163-Role-permissions-table).
* Une association créée au nom d’un espace de travail ne couvre que celui-ci.

L’API ne permet pas d’élargir cette portée. Sans association, les requêtes échouent avec `400` et `No workspace is linked to this API project.`

Chaque requête exige les en-têtes standard :

```sh En-têtes
Authorization: Bearer $RUNWAYML_API_SECRET
X-Runway-Version: 2024-11-06
```

## Exporter un mois d’utilisation des crédits {#export-a-month-of-credit-usage}

`/v1/organization/webapp/usage` renvoie une ligne par génération, de la plus récente à la plus ancienne. `from` et `to` sont tous deux obligatoires ici. `from` est inclus, `to` est exclu.

::sample month-of-usage

**Node**

Aucun SDK ne propose de méthode typée pour ces points de terminaison ; utilisez la méthode générique `get` du client :

```ts Node
import RunwayML from '@runwayml/sdk';

const client = new RunwayML();

const page = await client.get('/v1/organization/webapp/usage', {
  query: { from: '2026-01-01T00:00:00Z', to: '2026-02-01T00:00:00Z' },
});
```

Chaque ligne indique qui a généré quoi, où et à quel coût :

::sample workspace-usage-response

Quelques champs demandent de l’attention :

* `transactionId` est propre à la ligne et stable d’une requête à l’autre : utilisez-le pour éliminer les doublons lorsque les extractions se chevauchent.
* `taskId` désigne la génération à laquelle la ligne appartient. Un débit et ses remboursements ont le même ; il vaut `null` pour l’utilisation d’App Studio, qui n’a pas de génération.
* `type` vaut `charge` ou `refund`. Un remboursement est une ligne à part avec des `credits` négatifs : la somme des `credits` en tient donc compte.
* `email` devient vide une fois le compte de la personne définitivement supprimé ; basez donc vos rapports sur `userId`.
* `timestamp` est le moment où la génération a été débitée : c’est la date à rapprocher d’une facture.
* `unit` vaut toujours `credits`.

`status`, `outputType` et `outputCount` décrivent la génération au moment de votre requête, et non du débit : `status` peut donc changer d’une extraction à l’autre. Si vous stockez les lignes, faites un upsert sur `transactionId`. Une ligne de remboursement porte aussi le `status` de la génération ; un remboursement ne signifie donc pas qu’elle a échoué. `outputCount` est le nombre de fichiers renvoyés, y compris ceux supprimés ensuite ; il vaut `0` s’il n’y en a aucun, par exemple en cours d’exécution ou après un échec. Les trois valent `null` si `taskId` est `null` ou si la génération n’existe plus ; `outputType` est aussi `null` si le type n’a jamais été enregistré. La [référence de l’API](/api) liste les valeurs possibles de `status` et d’`outputType`.

`projectId` et `projectName` indiquent le projet de l’application web où la génération a été faite. Il s’agit d’un projet dans un espace de travail, et non de votre projet API. Les deux valent `null` si aucun projet n’est enregistré : travail hors projet, utilisation d’App Studio et générations antérieures au suivi des projets (de fin mai à mi-août 2026). `projectName` est le nom actuel du projet ; regroupez donc par `projectId`. Les projets archivés ou supprimés conservent les deux valeurs.

Ce sont des lignes brutes, et non des synthèses. Il n’existe pas de point de terminaison d’agrégation ; les totaux, comme les crédits par espace de travail ou les utilisateurs actifs par mois, sont à calculer vous-même, comme dans l’exemple de refacturation ci-dessous.

## Parcourir toutes les lignes {#page-through-every-row}

Les trois points de terminaison de liste ont la même structure : `data`, `hasMore`, `nextCursor`. `limit` accepte de 1 à 100, 50 par défaut. Pour la page suivante, renvoyez `nextCursor` dans `cursor` avec les mêmes filtres. Traitez les curseurs comme des chaînes opaques et transmettez-les tels quels. Vous avez terminé lorsque `hasMore` vaut `false` et `nextCursor` vaut `null`.

::sample roll-up-usage

Un mois chargé représente des milliers de lignes : tenez compte de la limite de débit ci-dessous.

## Cibler des espaces de travail précis {#report-on-specific-workspaces}

Deux filtres facultatifs fonctionnent sur les trois points de terminaison de liste. `workspaceIds` accepte jusqu’à 50 ID séparés par des virgules et vaut par défaut tous les espaces de travail administrés par le compte associé. Un ID hors de votre portée fait échouer toute la requête avec `400` : une faute de frappe ne peut pas réduire un rapport à votre insu. `organizationId` choisit l’[organisation](https://help.runwayml.com/hc/en-us/articles/40261817303699-Organization-spaces-for-Enterprise) : facultatif si une seule est associée, obligatoire s’il y en a plusieurs. Ajoutez l’un ou l’autre à l’une des trois requêtes de liste :

::sample usage-for-workspaces

## Agréger l’utilisation pour la refacturation {#roll-usage-up-for-chargeback}

Chaque ligne contient `workspaceId` et `credits` : un rapport de refacturation est donc un simple regroupement des lignes déjà obtenues :

Vous obtenez ainsi les montants à facturer :

::sample usage-totals-response

Regroupez par `projectId` pour une ventilation par projet, par `email` pour une ventilation par personne, ou par `tool` pour voir où part la dépense. Les crédits Enterprise proviennent d’[une réserve commune](https://help.runwayml.com/hc/en-us/articles/32117491177619-Enterprise-Credits) ; leur répartition vous appartient.

## Prendre un instantané des membres de l’espace de travail {#take-a-snapshot-of-workspace-members}

`/v1/organization/webapp/members` renvoie une ligne par personne et par espace de travail : membres actuels, invitations en attente et membres retirés. Il décrit chaque espace de travail au moment de l’appel ; il n’y a donc ni `from` ni `to`.

::sample member-snapshot

Chaque ligne indique qui est la personne, de quel espace de travail il s’agit, son rôle et si elle en est toujours membre :

::sample workspace-members-response

`status` et `deactivationReason` décrivent ensemble l’état de chaque adhésion :

| `status` | `deactivationReason` | Signification |
| - | - | - |
| `active` | `null` | Membre de l’espace de travail. |
| `invited` | `null` | Invité, mais l’invitation n’est pas encore acceptée. |
| `deactivated` | `removed` | Ancien membre, retiré de l’espace de travail. |
| `deactivated` | `invite_ended` | L’invitation a été refusée ou révoquée. Les deux cas sont enregistrés de la même façon. |
| `deactivated` | `suspended` | Le compte Runway de la personne est suspendu. |

Quelques champs demandent de l’attention :

* Une personne présente dans plusieurs espaces de travail a une ligne pour chacun. Pour compter les personnes, regroupez par `userId`, ou par `email` pour une invitation sans `userId`.
* `membershipId` est propre à la ligne et stable d’une requête à l’autre : utilisez-le pour mettre à jour les lignes stockées.
* `userId` vaut `null` pour une invitation envoyée à une adresse sans compte Runway. Sinon, basez vos rapports dessus : il ne change pas si l’e-mail change.
* `role` vaut `viewer`, `editor`, `admin` ou `non-generating-admin` (Billing Admin).
* Les personnes dont le compte Runway a été supprimé n’apparaissent pas.

`deprovisionedAt` indique approximativement la fin de l’adhésion, c’est-à-dire sa dernière modification. Il vaut `null` tant qu’elle n’a pas pris fin, y compris pour un compte suspendu. `lastActiveDate` est la dernière date UTC à laquelle la personne a utilisé Runway, dans n’importe quel espace de travail ; elle peut donc être postérieure à `deprovisionedAt`. C’est une date, et non une heure de connexion ; pour les connexions exactes, lisez les événements d’audit `UserLogin` et `SSOLogin`. `lastActiveDate` vaut `null` pour qui n’a jamais accepté son invitation ou n’a aucune activité enregistrée.

Les lignes sont triées par `membershipId`.

## Lire le journal d’audit {#read-the-audit-log}

`/v1/organization/webapp/audit_logs` renvoie les mêmes événements que ceux visibles par un administrateur dans Organization Settings → Audit Logs, du plus récent au plus ancien, avec la même structure et les mêmes filtres. `from` et `to` sont facultatifs ici. Omettez les deux pour remonter tout l’historique.

Deux filtres lui sont propres. `actions` accepte jusqu’à 50 actions d’audit et rejette les valeurs non prises en charge avec `400`. `actorEmails` accepte jusqu’à 50 e-mails ; une adresse inconnue de Runway renvoie une page vide, et non une erreur.

Les actions prises en charge couvrent les connexions et le provisionnement SSO, les changements d’adhésion, l’activité sur les ressources et le partage, et la facturation, dont `AssetDownloaded` et `CreditsTransferred`. La [référence de l’API](/api) liste toutes les valeurs acceptées.

::sample audit-log-filter

::sample audit-log-response

`actorUsername` et `actorEmail` peuvent tous deux valoir `null` ; ne vous appuyez sur aucun des deux pour identifier l’auteur. `actorDeleted` signifie que la personne a été supprimée depuis.

## Obtenir tous les détails d’un événement {#get-the-full-detail-for-one-event}

Pour tout ce qui a été enregistré sur un événement, récupérez-le par son `eventId` :

::sample audit-log-event

Vous obtenez les champs de la liste, ainsi que des `metadata` propres à l’action et les détails de la requête utiles à une enquête :

::sample audit-event-response

`metadata` utilise des clés lisibles comme `Invited member` et `Previous role`, et ne contient que celles utiles à l’action ; prévoyez donc qu’une clé puisse manquer.

Ce point de terminaison accepte aussi `organizationId`. Un événement inexistant et un événement hors de votre portée renvoient tous deux `404` : un `404` ne prouve donc pas qu’il ne s’est rien passé.

## Planifier l’exécution {#run-it-on-a-schedule}

Pour un export nocturne, demandez une période fermée plutôt que de conserver un curseur entre deux exécutions. Un curseur n’est valable qu’avec les filtres d’origine :

::sample usage-for-one-day

Comme `to` est exclu, les périodes consécutives se suivent sans compter deux fois la ligne à la limite.

Pour les journaux d’audit, une autre approche est possible : partez de l’entrée la plus récente et arrêtez-vous dès que vous atteignez un `eventId` déjà enregistré.

Le point de terminaison des membres n’a pas de période. Récupérez toutes les pages à chaque exécution et remplacez l’instantané précédent. Pour suivre l’évolution, conservez la copie de chaque exécution et comparez-les.

## Erreurs et limites de débit {#errors-and-rate-limits}

Chaque point de terminaison autorise 10 requêtes toutes les 10 secondes par projet API, puis répond `429 Too Many Requests`. Une courte pause entre les pages suffit à rester sous la limite.

| Statut | Signification |
| - | - |
| `400` | Échec de validation de `from`, `to`, `cursor`, `actions`, `workspaceIds`, `organizationId` ou `actorEmails`. Ou bien : aucun compte associé, `organizationId` manquant alors que plusieurs organisations sont associées, ou espace de travail hors de portée. |
| `401` | Clé API manquante ou non valide, organisation sans forfait Enterprise, compte associé sans espace de travail d’organisation, ou `organizationId` non associé à ce projet. |
| `404` | L’entrée du journal d’audit n’existe pas ou n’est pas visible par vos espaces de travail associés. Point de terminaison de détail uniquement. |
| `429` | Limite de débit dépassée. |

Suivez les conseils de [gestion des erreurs](/errors/errors) pour qu’un export planifié résiste à un `429` occasionnel sans perdre une journée de données.
