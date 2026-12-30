---
outdated: true
title: Créer une intégration
summary: Placez un personnage dans votre application. Votre serveur lance l’appel et le navigateur le rejoint.
type: guide
updated: 2026-12-30
related:
  - /characters/screens: Montrer une caméra ou un écran au personnage
  - /characters/tools: Laisser le personnage agir
  - /characters/troubleshooting: Corriger un appel qui ne fonctionne pas
---

## Comment tout s’articule {#how-the-parts-fit}

```states
# Le navigateur
Demander: La personne lance un appel
# Votre serveur
Créer: Ouvrir une session avec votre clé
Attendre: Vérifier jusqu’à ce qu’elle soit prête
Connecter: Récupérer une fois les informations de l’appel
# L’appel
Rejoindre: Le navigateur se connecte et la conversation commence
```

Votre clé reste sur votre serveur. Le navigateur ne reçoit que des informations valables pour un seul appel.

> [!WARNING] Gardez la clé sur le serveur
> Si une clé se retrouve dans un navigateur ou un dépôt public, [remplacez-la](/guides/api-keys) aussitôt.

## Installer les paquets {#install-the-packages}

::sample install-the-characters-packages--react

Sur votre serveur, donnez à `RUNWAYML_API_SECRET` la valeur de votre [clé API](/console/keys).

## Ajouter la route serveur {#add-the-server-route}

Cette route crée une session, attend qu’elle soit prête et renvoie ce dont le navigateur a besoin. Elle est écrite pour Next.js, mais les mêmes étapes valent pour tout serveur.

::sample add-a-character-to-a-next-js-app--app-api-avatar-session-route-ts

Avant la mise en production, vérifiez qui fait la demande. Sinon, quiconque trouve la route peut lancer des appels à vos frais.

Enregistrez l’ID de la session avec vos données. Il vous servira plus tard à [relire l’appel](/characters/concepts#read-a-call-afterwards).

## Afficher l’appel {#show-the-call}

`AvatarCall` se connecte et affiche tout l’appel pour vous.

::sample add-a-character-to-a-next-js-app--app-page-tsx

Remplacez `customer-service` par l’ID de [votre propre personnage](/characters/create-your-own).

### Permettre le partage d’écran {#let-people-share-their-screen}

::sample add-a-character-to-a-next-js-app--app-screen-share-page-tsx

[Caméra et écran](/characters/screens) présente d’autres façons de faire.

### Le concevoir vous-même {#design-it-yourself}

Utilisez `AvatarSession` pour vos propres boutons et votre propre mise en page. `useAvatarSession` donne l’état de l’appel, et `useLocalMedia` active ou coupe le micro et la caméra.

::sample add-a-character-to-a-next-js-app--components-customavatarui-tsx

## Sans React {#without-react}

Installez plutôt le paquet de base. Il fonctionne avec Svelte, Vue ou une simple page.

::sample install-the-characters-packages--without-react

Gardez la même route serveur. Dans le navigateur, `streamTo` rejoint l’appel et affiche le personnage dans un élément vidéo.

::sample add-a-character-without-react--main-ts

Pour vous connecter d’abord et choisir l’élément vidéo plus tard, appelez `connect` avec les identifiants, puis `streamTo` sur la session.

## Navigateurs {#browsers}

| | |
| --- | --- |
| Chrome | 74 ou version ultérieure |
| Edge | 79 ou version ultérieure |
| Firefox | 78 ou version ultérieure |
| Safari | 14.1 ou version ultérieure |

Les personnes doivent autoriser le micro. La caméra n’est à autoriser que si vous l’utilisez.
