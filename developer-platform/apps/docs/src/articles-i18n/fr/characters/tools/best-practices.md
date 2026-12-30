---
outdated: true
title: Bonnes pratiques pour les outils
summary: Écrivez des noms, des descriptions et des valeurs que le personnage comprend à chaque fois.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/reference: Toutes les limites
  - /characters/tools: Choisir le type d’outil
---

## Dire quand l’utiliser {#say-when-to-use-it}

Le personnage ne sait que ce que dit la description. Indiquez le moment, pas seulement l’action.

| Au lieu de | Écrivez |
| --- | --- |
| Récupère les infos de commande | Cherche une commande quand quelqu’un pose une question sur la livraison ou le suivi. Renvoie son état et sa date d’arrivée. |
| L’ID | L’ID de commande que donne la personne, par exemple ORD-12345 |

## Utiliser aussi la personnalité {#use-the-personality-too}

Avec plusieurs outils, expliquez au personnage comment s’en servir. Par exemple : cherche une commande avant de répondre, et relis d’abord l’ID de la commande.

## Décrire chaque valeur {#describe-each-value}

| | |
| --- | --- |
| `string` | Du texte, comme `"ORD-12345"`. Ajoutez `enum` pour n’autoriser que certaines valeurs. |
| `integer` | Un nombre entier, comme `42` |
| `number` | N’importe quel nombre, comme `3.14` |
| `boolean` | `true` ou `false` |
| `array` | Une liste. Précisez le type d’élément qu’elle contient. |
| `object` | Un groupe de valeurs nommées, chacune décrite de la même façon |

Chaque valeur a besoin d’un `type`, d’un `name` et d’une `description`. Elle est obligatoire, sauf si vous réglez `required` sur `false`.

Cette session les utilise tous, avec une personnalité qui indique quand se servir de chaque outil :

::sample session-with-ticket-tool

## Tester en parlant {#test-it-by-talking}

1. Demandez de trois façons différentes, et vérifiez que l’outil s’exécute à chaque fois.
2. Demandez quelque chose d’approchant, et vérifiez que l’outil ne s’exécute pas.
3. Omettez une valeur, et vérifiez que le personnage la demande.

Ensuite, [relisez l’appel](/characters/tools/reference#read-past-calls) pour voir ce que le personnage a envoyé.
