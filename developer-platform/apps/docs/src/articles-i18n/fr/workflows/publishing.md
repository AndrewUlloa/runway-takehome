---
title: Publier un Workflow
summary: Associez un espace de travail de l’application Runway à votre projet Runway Dev, publiez un Workflow comme point de terminaison et trouvez l’ID de sa version et de ses nœuds d’entrée dans le portail développeur.
type: guide
updated: 2026-12-30
related:
  - /workflows/running: Lancer ce que vous avez publié
  - /usage/organizations-and-roles: Qui peut associer un espace de travail
---

Les Workflows se créent dans l’[application Runway](https://app.runwayml.com/workflows) et se publient dans un projet Runway Dev. Il faut pour cela associer, une seule fois, un espace de travail de l’application à votre projet.

## Associer un espace de travail de l’application Runway {#link-a-runway-app-workspace}

Un espace de travail peut être associé à un seul projet Runway Dev. L’opération demande un administrateur de chaque côté : celui du projet crée le code, celui de l’espace de travail l’utilise.

1. Dans le [portail développeur](/console/keys), ouvrez **Manage**, puis **Connections**. Sous **Link Runway app account**, choisissez **Get started** (ou **Link a new workspace** s’il y en a déjà un) et copiez le code à usage unique. Il expire au bout de six heures.
2. Dans l’application Runway, ouvrez **Workspace Settings**, choisissez **Link** sous **Developer account** et collez le code. Avec un forfait Enterprise, passez plutôt par **Organization Settings** : consultez [Associer les comptes développeur et application web](https://help.runwayml.com/hc/en-us/articles/50682640721555-Linking-Developer-and-Web-App-accounts).

Une fois les comptes associés, les Editors et les Admins de l’espace de travail peuvent publier des Workflows dans le projet. Exécutez-les avec une clé API de ce projet.

## Publier un point de terminaison {#publish-an-endpoint}

Créez et testez le Workflow dans l’application Runway : consultez [Présentation des Workflows](https://help.runwayml.com/hc/en-us/articles/45763528999699-Introduction-to-Workflows). Choisissez ensuite **Publish**, puis **Publish new endpoint**, et sélectionnez les entrées et les sorties à exposer. Seules les sorties exposées figurent dans l’`output` d’une exécution. Si la publication échoue parce que le Workflow utilise des ressources d’un autre espace de travail, dupliquez-le dans le vôtre et publiez la copie.

Masquer une entrée ne fait que la retirer du formulaire du portail développeur. Sa valeur reste lisible via `GET /v1/workflows/{id}` et modifiable dans une requête.

## La trouver dans le portail développeur {#find-it-in-the-developer-portal}

Ouvrez **Workflows** dans le portail développeur. Chaque Workflow liste ses versions publiées par **Endpoint ID**. La page d’une version affiche le libellé et l’**ID de nœud** de chaque entrée exposée, un formulaire pour l’exécuter avec des entrées de test, et **Get code** avec des exemples cURL, Node.js et Python. Les requêtes désignent les entrées par ID de nœud : consultez [Exécuter un Workflow](/workflows/running).

## Versions {#versions}

Pour mettre à jour votre intégration, publiez à nouveau le Workflow, testez la nouvelle version, puis changez l’ID appelé. Conservez cet ID dans la configuration plutôt que dans le code, pour éviter un déploiement.

Les versions antérieures restent disponibles : `GET /v1/workflows` liste tous les Workflows publiés et leurs versions, de la plus récente à la plus ancienne.
