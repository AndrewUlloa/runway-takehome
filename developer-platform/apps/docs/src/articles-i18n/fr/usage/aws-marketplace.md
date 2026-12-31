---
title: AWS Marketplace
summary: Abonnez-vous à Runway Dev via AWS Marketplace et facturez l’utilisation sur votre compte AWS. Découvrez les étapes et ce qui change pour votre projet.
type: guide
updated: 2026-12-30
related:
  - /usage/tiers: Votre palier augmente toujours avec l’utilisation
  - /guides/enterprise: Obtenir une offre privée
---

Vous pouvez vous abonner à Runway Dev via [AWS Marketplace](https://aws.amazon.com/marketplace) et faire facturer votre utilisation sur votre compte AWS.

## Comment ça marche {#how-it-works}

Un abonnement AWS Marketplace associe un projet Runway Dev qui vous appartient, nouveau ou existant, à votre compte AWS.

Tant que l’abonnement est actif, l’utilisation de l’API par le projet est transmise régulièrement à AWS et figure sur votre facture AWS. Les crédits Runway existants du projet sont dépensés en premier ; la facturation AWS s’applique ensuite. Un abonnement via l’offre publique n’est actif qu’après notre approbation. Consultez [Approbation](#approval).

L’utilisation déclarée à AWS Marketplace compte dans les critères de dépense pour passer automatiquement au [niveau d’utilisation](/usage/tiers) supérieur. Les achats de crédits éligibles effectués avant l’association de l’abonnement restent pris en compte.

Pour demander des limites plus élevées, sélectionnez **Request exception** sur la page Usage de votre projet dans le portail développeur. La démarche est la même pour les projets facturés via AWS Marketplace.

## S’abonner {#subscribing}

Abonnez-vous à l’[offre Runway Dev](https://aws.amazon.com/marketplace/pp/prodview-iruhzes2gogto) sur AWS Marketplace. AWS vous redirige vers le portail développeur, où vous vous connectez (ou créez un compte) et choisissez ou créez le projet auquel associer l’abonnement.

Pour des conseils généraux sur AWS, consultez [S’abonner à des produits SaaS](https://docs.aws.amazon.com/marketplace/latest/buyerguide/saas-subscriptions.html).

## Approbation {#approval}

Si vous vous abonnez via l’offre publique de Runway Dev, nous devons approuver votre abonnement avant le début de la facturation AWS. Lorsque vous associez votre projet, le portail développeur indique que l’abonnement est en attente d’approbation.

Jusqu’à l’approbation, votre projet continue de dépenser ses crédits Runway. S’ils s’épuisent, vous ne pouvez plus lancer de générations avant d’en racheter ou d’obtenir notre approbation. Vous pouvez acheter des crédits en attendant.

Si vous vous abonnez via une offre privée, aucune approbation n’est nécessaire.

## Utiliser l’API {#using-the-api}

Associer un abonnement ne change rien à votre façon d’accéder à l’API ou de l’utiliser. Vous continuez à [utiliser Runway Dev](/guides/using-the-api) et votre projet comme avant : vos clés API fonctionnent toujours et votre accès aux modèles et aux fonctionnalités reste le même.

## Limites {#limitations}

* Les crédits Runway Dev existants du projet sont dépensés en premier. La facturation AWS ne s’applique qu’une fois ces crédits épuisés.
* Vous ne pouvez plus acheter de crédits une fois l’abonnement actif.
* Vous ne pouvez pas configurer la [facturation automatique](/usage/autobilling) tant qu’un abonnement est associé.

## Se désabonner {#unsubscribing}

Résiliez votre abonnement depuis la console AWS Marketplace : consultez [Résilier votre abonnement SaaS](https://docs.aws.amazon.com/marketplace/latest/buyerguide/cancel-subscription.html#cancel-saas-subscription).

La résiliation met fin à la facturation AWS Marketplace une fois traitée, puis le projet revient à la facturation standard par crédits. L’utilisation déjà facturée sur votre compte AWS n’est pas remboursée.
