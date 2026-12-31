---
title: Configurer la facturation automatique
summary: Configurez la facturation automatique pour Runway Dev : paiements, achats de crédits et seuils, pour générer des vidéos par IA sans interruption.
type: guide
updated: 2026-12-30
related:
  - /usage/tiers: La dépense maximale sur 30 jours
  - /usage/organizations-and-roles: Qui peut l’activer
---

Pour éviter que votre projet ne manque de crédits, la facturation automatique peut les recharger pour vous. [Créez un compte](/sign-up) pour commencer.

## Mettre en place la facturation automatique {#setting-up-autobilling}

Dans l’onglet de facturation de votre projet, choisissez l’option de facturation automatique. Le rôle Admin ou Billing admin est nécessaire pour la configurer ou la modifier : consultez [Projets et rôles](/usage/organizations-and-roles).

Commencez par choisir les seuils de la facturation automatique :

1. La valeur « recharge below » est le seuil sous lequel vos crédits doivent être rechargés.
2. La valeur « recharge amount » est le nombre de crédits achetés. Elle doit être d’au moins 1000 crédits (soit 10 $).

Indiquez ensuite un moyen de paiement. Vous pouvez en ajouter un via Stripe.

## Déroulement de la facturation automatique {#autobilling-process}

Toutes les heures, nous vérifions si votre solde est passé sous le seuil « recharge below ». Si c’est le cas, nous tentons de débiter le moyen de paiement enregistré du nombre de crédits indiqué par « recharge amount ». Une taxe de vente peut s’ajouter selon votre lieu de résidence.

Si le paiement échoue, nous vous prévenons par e-mail et réessayons après 24 heures. En cas de nouvel échec, nous vous prévenons encore et faisons une dernière tentative 24 heures plus tard. Si les trois tentatives échouent, nous n’en faisons plus d’autre.

### Rétablir la facturation automatique {#fixing-autobilling}

Selon la cause de l’échec, un nouveau moyen de paiement peut être nécessaire ou non. Un refus pour provision insuffisante n’en exige pas forcément, alors qu’un refus dû à une carte expirée en exige un.

Une fois les nouvelles informations de paiement fournies, vous pouvez déclencher la facturation automatique à la main dans le portail. Si ce paiement réussit, la facturation automatique interrompue après trois échecs successifs est réactivée.

## Incidence des niveaux {#tier-considerations}

Chaque niveau d’utilisation fixe une dépense mensuelle maximale : le nombre maximal de crédits que vous pouvez acheter sur une période de 30 jours. Si la dépense mensuelle restante de votre projet est inférieure à « recharge amount », la recharge est limitée à ce montant restant.

Si la dépense mensuelle restante de votre projet est inférieure à 10 $, la facturation automatique échoue.
