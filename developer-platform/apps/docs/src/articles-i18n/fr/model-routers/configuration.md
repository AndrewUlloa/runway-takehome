---
title: Configurer un Model Router
summary: Créez et gérez des configurations de Model Router dans le portail développeur Runway. Définissez une préférence d’optimisation, les modèles éligibles et un prix plafond par modalité, puis utilisez l’ID de la configuration dans vos appels API.
type: guide
updated: 2026-12-30
related:
  - /model-routers/generating: Utiliser le routeur
  - /guides/pricing: Le coût de chaque modèle
  - /usage/organizations-and-roles: Qui peut créer des routeurs
---

Une configuration de Model Router est un ensemble nommé et réutilisable de préférences de routage pour un cas d’usage. Vous la créez une fois dans le [portail développeur](/console/keys) et la désignez par son ID dans vos requêtes de génération, sans répéter vos préférences à chaque appel.

## Créer une configuration {#create-a-configuration}

Dans le portail développeur, ouvrez **Model Routers** et choisissez **New config**. Une configuration comprend les réglages suivants :

### ID, nom et description de la configuration {#config-id-name-and-description}

Définissez un **ID de configuration** : un identifiant court et immuable (un slug adapté aux URL, comme `preview-fast`) à transmettre dans vos requêtes de génération pour appliquer cette configuration. Il est fixé à la création et ne peut plus être modifié.

Donnez-lui aussi un **nom** lisible (obligatoire) pour la reconnaître plus tard, par exemple `Preview` ou `Final Export`, et éventuellement une **description**.

### Modèles éligibles {#eligible-models}

Par défaut, le routeur a accès à tous les modèles vidéo, image et audio, et les nouveaux modèles deviennent automatiquement éligibles. Pour restreindre cet ensemble, deux modes sont proposés :

* **Liste d’autorisation** — seuls les modèles répertoriés sont éligibles, et les nouveaux ne sont jamais ajoutés automatiquement. À utiliser pour un ensemble fixe et fermé.
* **Liste d’exclusion** — tous les modèles sont éligibles, sauf ceux répertoriés. Les nouveaux modèles sont inclus automatiquement à leur sortie. À utiliser pour exclure certains modèles tout en gardant l’accès automatique aux nouveaux.

Les modèles sont identifiés par leur nom (par exemple `seedance2_5`, `gpt_image_2` ou `seed_audio`). Les listes peuvent mélanger les modalités ; lors d’une génération, le routeur ne considère que les modèles correspondant au point de terminaison appelé. Consultez [Générer avec un Model Router](/model-routers/generating).

### Préférence d’optimisation {#optimization-preference}

Choisissez le critère unique que le routeur doit optimiser parmi les modèles éligibles :

* **Coût** — privilégie le modèle éligible le moins cher.
* **Latence** — privilégie le modèle éligible le plus rapide.
* **Qualité** — privilégie le modèle éligible de la plus haute qualité.

Le routeur n’applique cette préférence qu’après avoir retenu les modèles capables de répondre à la requête : il choisit donc toujours parmi ceux qui respectent vos autres contraintes.

### Nombre maximal de crédits par génération {#maximum-credits-per-generation}

Vous pouvez plafonner le nombre de crédits d’une génération. Le plafond se définit **par modalité** : vidéo, image et audio ont chacun le leur, et une même configuration peut donc fixer un budget différent par type de génération.

Tout modèle dont le coût estimé dépasserait le plafond de la modalité est exclu avant l’application de la préférence. Si aucun modèle ne peut répondre à la requête sans dépasser le plafond, elle est refusée avec une erreur explicite : consultez [aucun modèle éligible](/model-routers/generating#no-eligible-model).

Laissez une modalité vide pour n’appliquer aucune contrainte de prix. Les crédits sont la même unité que dans le reste de l’API ; consultez les [tarifs](/guides/pricing) de chaque modèle.

> [!NOTE] Astuce
> Le nombre maximal de crédits par génération est un plafond strict qu’aucun modèle ne peut dépasser pour cette modalité. Il est indépendant de la préférence **Coût**, qui détermine seulement quel modèle l’emporte parmi ceux déjà sous le plafond.

## Enregistrer et utiliser une configuration {#save-and-reference-a-configuration}

Une fois enregistrée, une configuration s’applique en transmettant son ID dans vos requêtes de génération. Vous pouvez la créer avec toutes les valeurs par défaut et la modifier plus tard. Pour router des requêtes, consultez [Générer avec un Model Router](/model-routers/generating).

## Gérer les configurations {#manage-configurations}

Gérez vos configurations dans la section Model Routers du portail développeur :

* **Modifier** — mettez à jour le nom, la description ou les réglages. Modifier les réglages ajoute une nouvelle version ; les changements s’appliquent aux requêtes suivantes, jamais rétroactivement. L’ID de configuration est fixe.
* **Supprimer** — supprimez une configuration. Elle ne peut plus servir à générer : toute requête utilisant son ID échoue.

Pour gérer les configurations par programmation, les mêmes actions de création, de mise à jour et de suppression sont disponibles dans l’[API Model Router](/api) et les [SDK Runway](/api-details/sdks).

> [!WARNING] Attention
> La suppression d’une configuration est définitive et immédiate. Toute intégration qui utilise encore son ID, y compris celles que vous ne gérez pas, commencera à échouer. Pour simplement suspendre une configuration, cessez de l’utiliser au lieu de la supprimer.
