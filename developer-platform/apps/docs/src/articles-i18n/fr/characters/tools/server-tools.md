---
outdated: true
title: Outils serveur
summary: Laissez un personnage chercher une information sur votre serveur, puis en parler.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/client-tools: Quand seule la page doit changer
  - /characters/tools/reference: Limites et solutions
---

## Envoyer l’outil avec la session {#send-the-tool-with-the-session}

::sample session-with-tools

## Répondre depuis votre serveur {#answer-on-your-server}

Installez `@runwayml/avatars-node-rpc`. Il rejoint l’appel et exécute votre fonction chaque fois que le personnage utilise l’outil.

```sh Terminal
npm install @runwayml/avatars-node-rpc
```

::sample answer-a-character-s-server-tools--server-tools-ts

Lancez-le quand la session est `READY` ou `RUNNING`. Démarrez ensuite un appel et demandez où est une commande. Le personnage dit ce que votre fonction a renvoyé.

> [!WARNING] Vérifiez ce qui est demandé
> Les valeurs viennent d’une conversation, traitez-les donc comme toute donnée extérieure. Vérifiez que la personne peut voir la commande avant de la renvoyer.

## Fixer le délai {#set-the-time-limit}

Le personnage attend une réponse pendant 4 secondes. Vous pouvez régler `timeoutSeconds` de 1 à 8.

::sample session-with-weather-tool

Si votre fonction met plus de temps, l’appel continue sans la réponse. Pour les recherches lentes, récupérez les données avant l’appel ou gardez-en une copie.

## En cas de problème {#when-something-goes-wrong}

| | |
| --- | --- |
| Votre fonction renvoie une erreur | Le personnage entend le message, écrivez-en donc un qu’il puisse répéter à quelqu’un |
| Votre serveur quitte l’appel | Les outils ne répondent plus et dépassent le délai. `onDisconnected` vous prévient. |
| Un second serveur tente de rejoindre l’appel | Il est refusé. Chaque session n’en accepte qu’un. |

## Utiliser aussi des outils client {#use-client-tools-too}

Placez les deux types dans la même liste `tools`. Écoutez les outils client dans le navigateur et répondez ici aux outils serveur. La dernière version de [ce fichier](/characters/tools/client-tools#send-them-with-the-session) montre comment faire.
