---
outdated: true
title: Widget intégré
summary: Ajoutez un personnage à n’importe quelle page web avec une ligne de code. Aucun serveur n’est nécessaire.
type: guide
updated: 2026-12-30
related:
  - /characters/integration: Créer plutôt votre propre appel
  - /characters/create-your-own: Créer d’abord le personnage
---

## Le widget vous convient-il ? {#is-the-widget-right-for-you}

| Widget | [Votre propre intégration](/characters/integration) |
| --- | --- | --- |
| Ce que vous ajoutez | Une balise script | Une route serveur et un composant |
| Serveur nécessaire | Non | Oui |
| Design | Les réglages du portail développeur | Tout ce que vous voulez |
| Idéal pour | Les pages marketing et d’aide | Les applications |

## Le mettre en place {#set-it-up}

1. Dans le portail développeur, ouvrez votre personnage, puis l’onglet **Embed**.
2. Sous **Allowed origins**, ajoutez l’adresse de votre site. Ajoutez aussi `http://localhost:3000` si vous testez sur votre ordinateur.
3. Réglez les limites et l’apparence, et vérifiez-les dans l’aperçu.
4. Copiez la balise script. Elle contient votre propre clé publique.
5. Collez-la dans votre page, juste avant `</body>`.

::sample add-the-widget-to-a-site--widget-html

Rechargez la page. Un bouton apparaît dans un coin, et permet de lancer un appel.

> [!WARNING] Tout visiteur peut appeler
> La clé de la balise est publique. C’est la liste des origines autorisées qui empêche d’autres sites de l’utiliser. N’intégrez qu’un personnage que tout le monde peut joindre, et fixez une limite quotidienne.

## Limites {#limits}

| | |
| --- | --- |
| Max Duration | La durée maximale d’un appel, en secondes. Elle est de 120 au départ. |
| Max Daily | Le nombre d’appels possibles par jour |

## Apparence {#look}

| | |
| --- | --- |
| Icône et libellé | Votre propre image, et quelques mots à côté |
| Couleurs | Le bouton, son texte et son arrière-plan |
| Texte | Ce que dit le bouton principal |
| Mise en page | Petite ou complète, ouverte ou fermée au départ |
| Forme de l’appel | Un cercle ou une vidéo complète |
| Emplacement | Le coin où il se trouve |

Vous pouvez aussi demander le partage d’écran dès le début de l’appel. Le navigateur demande quand même l’accord d’abord.

## S’il n’apparaît pas {#if-it-doesnt-appear}

- Vérifiez que l’adresse correspond exactement à une origine autorisée, avec `https` et l’éventuel numéro de port.
- Vérifiez que la balise script se trouve juste avant `</body>`.
- Vérifiez que vous avez des [crédits](/console/billing). Sans eux, les appels ne peuvent pas démarrer.
