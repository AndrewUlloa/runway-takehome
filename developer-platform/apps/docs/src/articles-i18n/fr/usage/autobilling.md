---
outdated: true
title: Rechargement automatique
summary: Achetez des crédits automatiquement quand votre solde baisse, pour que votre application ne s’arrête pas.
type: guide
updated: 2026-12-30
related:
  - /usage/tiers: La dépense maximale sur 30 jours
  - /usage/organizations-and-roles: Qui peut l’activer
---

## L’activer {#turn-it-on}

Il vous faut le rôle Administrateur ou Administrateur de facturation. Il reste désactivé tant que vous ne l’activez pas vous-même.

1. Ouvrez [Facturation](/console/billing) et configurez le rechargement automatique.
2. Réglez **Recharger en dessous de**, le solde qui déclenche un achat.
3. Réglez **Montant du rechargement**, les crédits à acheter. Le minimum est de 1 000 crédits, soit 10 $.
4. Vérifiez le **Plafond mensuel**, le maximum qu’il peut dépenser en 30 jours. Vous pouvez le fixer plus bas que ne le permet votre palier.
5. Ajoutez un moyen de paiement, puis activez le rechargement automatique.

## Choisir les valeurs {#choose-the-numbers}

Runway vérifie votre solde une fois par heure. Fixez la première valeur au-dessus de ce que vous dépensez pendant l’heure la plus chargée, sinon vous pourriez être à court entre deux vérifications.

Par exemple, 50 vidéos Gen-4.5 de cinq secondes prennent 3 000 crédits. Si vous pouvez en créer autant en une heure, rechargez en dessous de 3 000 au moins.

## Le maximum qu’il peut dépenser {#the-most-it-can-spend}

Il ne dépasse jamais votre plafond mensuel ni la limite de votre [palier](/usage/tiers) sur 30 jours. S’il reste moins que le montant du rechargement, il achète ce qui reste. S’il reste moins de 10 $, l’achat échoue.

> [!NOTE] Proposition
> Un plafond personnalisé est notre proposition. Aujourd’hui, seule existe la limite de votre palier.

## Le désactiver {#turn-it-off}

Ouvrez [Facturation](/console/billing) et désactivez le rechargement automatique. Il s’arrête aussitôt, et vous gardez les crédits achetés. Vos appels échouent ensuite quand le solde atteint zéro : surveillez-le ou ajoutez des crédits vous-même.

## Si un paiement échoue {#if-a-payment-fails}

Runway vous envoie un e-mail et réessaie après 24 heures, puis encore une fois 24 heures plus tard. Après trois échecs, il s’arrête.

1. Cherchez pourquoi. Une carte expirée doit être remplacée, mais pas forcément une carte sans provision.
2. Corrigez le problème dans [Facturation](/console/billing), puis lancez le paiement à la main.
3. Quand il réussit, le rechargement automatique reprend.
