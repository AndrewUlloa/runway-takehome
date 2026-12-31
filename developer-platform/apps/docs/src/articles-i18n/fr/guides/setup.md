---
title: Installation et configuration de l’API
summary: Configurez Runway Dev pour votre application. Suivez notre guide pour l’authentification, les environnements et la configuration initiale de l’intégration.
type: guide
updated: 2026-12-30
related:
  - /guides/quickstart: Créez votre première vidéo
  - /guides/api-keys: Conserver, remplacer et désactiver des clés
  - /usage/organizations-and-roles: Décidez qui peut faire quoi
---

Runway propose les modèles de génération de vidéos les plus avancés. Quelques étapes rapides suffisent pour les utiliser dans votre application.

## Configurer un projet {#set-up-a-project}

Commencez par créer un compte dans [le portail développeur](/console/keys). Vous pourrez ensuite créer un projet. Un projet correspond à votre intégration et contient des ressources comme les clés API et la configuration.

### Créer une clé {#create-a-key}

Une fois le projet créé, ouvrez l’onglet API Keys. Créez une clé et donnez-lui un nom explicite, comme « Tests de Matt », pour pouvoir la révoquer plus tard si nécessaire. La création et la désactivation de clés exigent le rôle Admin ou Developer : consultez [Projets et rôles](/usage/organizations-and-roles).

La clé ne s’affiche qu’une seule fois : copiez-la immédiatement en lieu sûr, par exemple dans un gestionnaire de mots de passe. Nous ne la redonnerons jamais en clair ; si vous la perdez, vous devrez la désactiver et en créer une autre.

Retirer un utilisateur de votre projet ne révoque pas son accès par clé API. Les clés étant liées au projet (et non à l’utilisateur), vous devez les désactiver séparément pour couper complètement l’accès.

### Ajouter des crédits {#add-credits}

Avant d’utiliser l’API, vous devez ajouter des crédits à votre projet. Ils servent à payer les ressources de calcul utilisées par vos modèles. Rendez-vous dans l’onglet Billing du portail développeur pour en ajouter. Un paiement minimal de 10 $ (à 0,01 $ par crédit) est requis pour commencer. L’ajout de crédits exige le rôle Admin ou Billing admin.

## Commencer votre intégration {#start-your-integration}

Vous avez maintenant un projet et une clé : vous pouvez commencer à créer avec Runway Dev.

### Utiliser votre clé API {#using-your-api-key}

Vos requêtes à l’API doivent inclure votre clé API dans les en-têtes. Nos SDK l’ajoutent automatiquement si elle est définie dans la variable d’environnement `RUNWAYML_API_SECRET`. Pour vos tests, vous pouvez l’exporter dans votre shell :

::sample set-the-key-as-a-variable--macos-and-linux

::sample set-the-key-as-a-variable--windows

En production, n’inscrivez pas votre clé en dur de cette façon. Chargez-la plutôt de façon sécurisée dans des variables d’environnement, avec un gestionnaire de secrets ou un outil similaire.
