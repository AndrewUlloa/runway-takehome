---
title: Étiquettes de requête
summary: Étiquetez vos requêtes de génération avec X-Runway-Tags, puis filtrez ou ventilez l’utilisation des crédits du projet selon ces étiquettes.
type: guide
updated: 2026-12-30
related:
  - /guides/usage-and-performance: Quoi d’autre surveiller
  - /usage/workspace-reporting: Suivre plutôt l’application Runway
---

Envoyez `X-Runway-Tags` avec une requête pour étiqueter les crédits qu’elle dépense. Vous pouvez ensuite filtrer et ventiler [`POST /v1/organization/usage`](/api/query-usage) selon ces étiquettes, ou faire de même sur la [page Usage](/console/usage) du portail développeur.

Utilisez des étiquettes pour les axes que vous suivez déjà : une équipe, un environnement, une campagne, un projet client.

> [!WARNING] Attention
> Les étiquettes sont enregistrées avec la génération et visibles dans les rapports d’utilisation et le portail développeur. N’y mettez pas de données personnelles d’utilisateurs finaux, comme des noms ou des adresses e-mail.

> [!NOTE] Astuce
> Pour la définition exacte de l’en-tête et des champs, consultez la [référence de l’API](/api).

## Étiqueter une requête {#tag-a-request}

L’en-tête est une liste de 10 étiquettes au plus, séparées par des virgules. Chacune est un simple libellé (`campaign-q4`) ou une paire `key:value` (`team:growth`). La paire est séparée au premier deux-points : `region:us:west` a pour clé `region` et pour valeur `us:west`.

Les étiquettes ne sont pas sensibles à la casse et sont enregistrées en minuscules. Les espaces autour des virgules sont ignorés et une étiquette répétée n’est enregistrée qu’une fois. Chacune compte 64 caractères au plus : lettres, chiffres, `_`, `-`, `.`, `/` et `:`. Une étiquette `key:value` doit avoir une clé et une valeur. L’en-tête complet compte 1 024 caractères au plus. Une étiquette non conforme entraîne le rejet de la requête avec `400`, avant le début de la génération.

L’en-tête s’applique aux requêtes qui lancent un travail : appels directs à un modèle, appels à un [Model Router](/model-routers), [recettes](/recipes), vidéos de personnages et sessions en temps réel, création de voix et exécutions de [Workflow](/workflows).

::sample tag-a-request

Pour étiqueter de la même façon tous les appels d’un client, définissez l’en-tête à sa création : `defaultHeaders` en Node, `default_headers` en Python. Une valeur `X-Runway-Tags` propre à une requête remplace cette valeur par défaut ; répétez donc les étiquettes à conserver.

## Exécutions de Workflows {#workflow-runs}

Une étiquette sur `POST /v1/workflows/{id}` est copiée sur chaque génération lancée par cette exécution. Étiquetez l’exécution une seule fois. Consultez [Exécuter un Workflow](/workflows/running).

## Filtrer et regrouper l’utilisation {#filter-and-group-usage}

`POST /v1/organization/usage` renvoie l’utilisation des crédits de ce projet par modèle et par jour, sur une période de 90 jours au plus. Ces totaux correspondent aux dépenses du projet API. L’utilisation de l’espace de travail de l’application web fait l’objet d’un export distinct : [Rapports de l’espace de travail](/usage/workspace-reporting). `startDate` et `beforeDate` sont des dates UTC, et `beforeDate` est exclue. Les données sont mises à jour toutes les heures ; l’activité récente peut ne pas encore apparaître.

Deux champs lisent les étiquettes. `tags` ne compte que les générations portant toutes les étiquettes indiquées (10 au plus, sans distinction de casse). `groupBy`, lui aussi insensible à la casse, ajoute une ventilation `resultsByTag` à côté des totaux `results` pour ces mêmes générations :

* `"tag"` crée un groupe par étiquette. Une génération à plusieurs étiquettes compte dans chacune ; la somme des groupes peut donc dépasser `results`.
* `"tag:team"` (avec la clé de votre choix) crée un groupe par valeur de cette clé. Chaque génération compte une fois, sous son étiquette `team:<value>`. Si une génération a deux valeurs pour la même clé, elle compte une fois, sous la première par ordre alphabétique. Une génération sans étiquette pour cette clé est signalée par `"tag": null`.

Si vous définissez `tags` ou `groupBy`, la réponse contient aussi `tags` : les étiquettes utilisées sur la période, par ordre alphabétique, limitées aux 1 000 qui totalisent le plus de crédits. Cette liste couvre toute la période, y compris les étiquettes absentes du filtre `tags`, pour vous montrer ce qui a été utilisé d’autre. `amount` correspond aux crédits nets de l’étiquette ce jour-là ; il est négatif si les remboursements dépassent les débits.

`tags` conserve les générations portant toutes les étiquettes indiquées. Une génération étiquetée `team:growth,env:prod,campaign-q4` correspond à `["team:growth", "env:prod"]`. Cette requête ne garde que l’utilisation en production, puis répartit les crédits selon la clé `team` :

::sample usage-by-tag

**Node**

Dans le SDK publié, le type de `retrieveUsage()` comprend `startDate` et `beforeDate`. En attendant que la prochaine version ajoute `tags` et `groupBy`, envoyez le corps directement :

```ts Node
import RunwayML from '@runwayml/sdk';

const client = new RunwayML();

const usage = await client.post('/v1/organization/usage', {
  body: {
    startDate: '2026-11-01',
    beforeDate: '2026-12-01',
    tags: ['env:prod'],
    groupBy: 'tag:team',
  },
});
```

**Python**

`extra_body` est fusionné dans le JSON tel qu’il est envoyé ; nommez donc les champs comme dans le corps de la requête (`groupBy`) :

```python Python
from runwayml import RunwayML

client = RunwayML()

usage = client.organization.retrieve_usage(
    start_date="2026-11-01",
    before_date="2026-12-01",
    extra_body={
        "tags": ["env:prod"],
        "groupBy": "tag:team",
    },
)
```

::sample usage-by-tag-response

`team:growth` et `team:brand` sont les générations de production portant cette clé. Le groupe `null` est l’utilisation en production sans étiquette `team`. Omettez `groupBy` si seuls les totaux `results` filtrés vous intéressent. Omettez `tags` pour obtenir toutes les générations de la période, y compris celles sans étiquette.

## Dans le portail développeur {#in-the-developer-portal}

La [page Usage](/console/usage) filtre par clé API, modèle et étiquette, et regroupe le graphique par total, modèle, étiquette ou clé d’étiquette. Le graphique et l’export CSV suivent cette sélection. Les données sont les mêmes que celles de `POST /v1/organization/usage`.
