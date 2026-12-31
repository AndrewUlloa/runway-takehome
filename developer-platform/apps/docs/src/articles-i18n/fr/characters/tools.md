---
title: Présentation de l’appel d’outils
summary: Laissez votre personnage appeler des outils pendant une session : déclencher une interface côté client, récupérer des données côté serveur ou interagir avec votre page.
type: concept
updated: 2026-12-30
related:
  - /characters/tools/best-practices: Écrire des outils qui fonctionnent à chaque fois
  - /characters/tools/reference: Toutes les limites au même endroit
---

L’appel d’outils permet au modèle de décider quand appeler une fonction nommée pendant une session en temps réel. Votre personnage peut modifier l’interface, consulter des données en direct ou cliquer sur des éléments de la page : il agit, au lieu de seulement parler.

## Comment ça marche {#how-it-works}

### 1. L’utilisateur parle {#1-user-speaks}

« Où en est ma commande 12345 ? »

### 2. Le modèle analyse l’intention {#2-model-analyzes-intent}

Le LLM analyse la demande et détermine qu’il a besoin d’informations externes pour répondre correctement.

### 3. Appel de l’outil {#3-tool-invocation}

Le modèle choisit l’outil approprié et génère un appel de fonction structuré :

::sample tool-call

### 4. Exécution de l’outil {#4-tool-execution}

Le système exécute l’outil selon son type :

* **Outils client :** votre gestionnaire frontend s’exécute (par exemple pour afficher un élément d’interface)
* **Outils serveur :** une requête de type HTTP parvient à votre serveur, qui renvoie un résultat

### 5. Intégration à la réponse {#5-response-integration}

Le résultat de l’outil est renvoyé au modèle, qui l’intègre à une réponse naturelle.

## Types d’outils {#tool-types}

Runway Characters prend en charge deux types d’outils, chacun conçu pour des usages différents. Vous pouvez les combiner dans une même session.

- [Outils client](/characters/tools/client-tools) : outils exécutés dans le navigateur pour piloter votre interface — superpositions, navigation et interactions avec la page.
- [Outils serveur](/characters/tools/server-tools) : outils exécutés sur votre serveur, dont les résultats alimentent la conversation.
