---
outdated: true
title: Projets et rôles
summary: Invitez des personnes dans votre organisation et donnez à chacune le rôle qui correspond à son travail.
type: guide
updated: 2026-12-30
related:
  - /guides/api-keys: Désactiver les clés quand quelqu’un s’en va
  - /usage/autobilling: Configuré par un administrateur ou un administrateur de facturation
---

## Ce que chaque rôle peut faire {#what-each-role-can-do}

| Action | Administrateur | Administrateur de facturation | Développeur | Lecteur |
| --- | --- | --- | --- | --- |
| Voir l’utilisation et les requêtes passées | Oui | Oui | Oui | Oui |
| Utiliser le playground | Oui | Oui | Oui | Non |
| Créer et désactiver des clés | Oui | Non | Oui | Non |
| Créer des Model Routers | Oui | Non | Oui | Non |
| Acheter des crédits et modifier le rechargement automatique | Oui | Oui | Non | Non |
| Fixer des plafonds de dépenses | Oui | Oui | Non | Non |
| Créer et archiver des projets | Oui | Non | Non | Non |
| Inviter, modifier et retirer des membres | Oui | Non | Non | Non |

La personne qui crée l’organisation en est propriétaire. Un propriétaire peut faire tout ce que fait un administrateur, et aussi transmettre la propriété à quelqu’un d’autre.

> [!NOTE] Proposition
> Aujourd’hui, les rôles sont propres à chaque projet, et le rôle Lecteur n’existe pas. Les administrateurs de facturation peuvent aussi gérer les membres et créer des Model Routers.

## Inviter quelqu’un {#invite-someone}

Vous devez être propriétaire ou administrateur.

1. Ouvrez **Membres** et saisissez son adresse e-mail.
2. Choisissez un rôle. Développeur est sélectionné au départ.
3. Pour un développeur ou un lecteur, choisissez les projets auxquels il a accès.
4. La personne accepte depuis son compte, ou en crée d’abord un.

Si vous invitez de nouveau la même personne, la nouvelle invitation remplace l’ancienne.

## Changer un rôle {#change-a-role}

Ouvrez le menu à côté de la personne dans **Membres** et choisissez **Modifier le rôle**.

## Retirer quelqu’un {#remove-someone}

Utilisez le même menu. Toute personne, sauf le propriétaire, peut aussi partir d’elle-même. Un propriétaire doit d’abord transmettre la propriété.

> [!WARNING] Ses clés continuent de fonctionner
> Une clé appartient au projet, pas à la personne. [Désactivez aussi les clés](/guides/api-keys) qu’elle avait.
