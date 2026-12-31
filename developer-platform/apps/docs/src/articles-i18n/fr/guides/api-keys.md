---
title: Clés API
summary: Une clé permet à votre serveur d’appeler l’API et de dépenser vos crédits. La clé complète ne s’affiche qu’une fois.
type: guide
updated: 2026-12-30
related:
  - /guides/setup: Définir la clé sur votre ordinateur
  - /guides/go-live: Vérifier vos clés avant le lancement
  - /errors/troubleshooting#youre-receiving-a-401-unauthorized-response: Corriger une clé qui ne fonctionne pas
---

## Créer une clé {#create-a-key}

1. Ouvrez [Clés API](/console/keys). Il vous faut le rôle Administrateur ou Développeur.
2. Donnez à la clé le nom du serveur ou de la personne qui l’utilise.
3. Copiez-la directement dans votre gestionnaire de secrets. Si vous la perdez, créez-en une autre.

## Gardez-la sur votre serveur {#keep-it-on-your-server}

Toute personne qui a la clé peut dépenser vos crédits, et vous êtes responsable de ce qu’elle crée. Ne mettez jamais une clé dans un navigateur, une application mobile, un dépôt ou une discussion. Votre application doit appeler votre propre serveur, et votre serveur appelle Runway.

## Remplacer une clé {#replace-a-key}

Deux clés peuvent fonctionner en même temps : votre application n’a donc jamais à s’arrêter.

1. Créez une nouvelle clé.
2. Mettez-la dans les réglages de votre serveur et redémarrez.
3. Vérifiez dans [Utilisation](/guides/usage-and-performance) que les requêtes viennent de la nouvelle clé.
4. Désactivez l’ancienne.

## Si une clé fuite {#if-a-key-leaks}

Désactivez-la d’abord, puis créez-en une autre. Cherchez dans votre utilisation les requêtes que vous ne reconnaissez pas. Cette commande trouve les clés dans un dépôt :

::sample find-a-leaked-key--git

## Quand quelqu’un s’en va {#when-someone-leaves}

Retirer une personne n’arrête pas les clés qu’elle a créées, car les clés appartiennent au projet. Désactivez toutes celles qu’elle a pu copier.
