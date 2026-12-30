---
title: Gérer les équipes et les autorisations
summary: Gérez les projets et les rôles dans Runway Dev. Configurez les autorisations de l’équipe et les contrôles d’accès pour l’utilisation de l’API.
type: guide
updated: 2026-12-30
related:
  - /guides/api-keys: Désactiver les clés quand quelqu’un s’en va
  - /usage/autobilling: Configuré par un administrateur ou un administrateur de facturation
---

Vous pouvez ajouter ou retirer des membres de votre projet pour partager l’accès aux clés, aux statistiques d’utilisation et à la facturation.

## Ajouter des membres à votre projet {#adding-members-to-your-project}

Sur la page Members de Runway Dev, invitez des membres par adresse e-mail et choisissez leur rôle. Le rôle par défaut est Admin : réglez-le avant d’envoyer l’invitation.

Les personnes sans compte sont invitées à en créer un et à rejoindre votre projet.

Les personnes qui ont déjà un compte voient une notification les invitant à rejoindre votre projet, dans les invitations de la barre de navigation supérieure.

Inviter une personne qui a déjà une invitation en attente remplace celle-ci ; le rôle de la plus récente s’applique.

## Rôles du projet {#project-roles}

Chaque membre a l’un des trois rôles suivants, valable dans tout le projet.

| Rôle | Accès |
| - | - |
| Admin | Tout. |
| Billing admin | Crédits, moyens de paiement, facturation automatique et membres. Ne peut ni créer ni désactiver de clés API. |
| Developer | Clés API. Ne peut pas gérer les crédits, les moyens de paiement, la facturation automatique ni les membres. |

Les trois rôles permettent d’utiliser le Playground, de créer des Model Routers et de consulter l’utilisation et l’historique des requêtes. Pour associer un espace de travail de l’application web Runway dans Manage → Connections, il faut être Admin ou Billing admin.

Le membre qui a créé le projet en est le propriétaire. Il a le même accès qu’un Admin ; il ne peut ni changer de rôle, ni être retiré, ni quitter le projet.

Lorsqu’un rôle n’autorise pas une action, la commande est grisée et une note indique à qui s’adresser.

## Modifier le rôle d’un membre {#changing-a-members-role}

Les Admins et les Billing admins peuvent modifier le rôle d’un membre, y compris le leur, sur la page Members : ouvrez le menu de la ligne du membre et choisissez Edit role.

## Retirer des membres de votre projet {#removing-members-from-your-project}

Les Admins et les Billing admins peuvent retirer des membres depuis la page Members, avec le même menu. Tout membre peut quitter le projet de lui-même.

Retirer un utilisateur de votre projet ne révoque pas son accès par clé API. Les clés étant liées au projet (et non à l’utilisateur), vous devez les désactiver séparément pour couper complètement l’accès.
