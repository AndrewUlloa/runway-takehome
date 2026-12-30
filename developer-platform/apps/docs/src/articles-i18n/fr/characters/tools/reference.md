---
outdated: true
title: Référence des outils
summary: Les limites des outils, comment relire les appels passés et que faire quand un outil ne s’exécute pas.
type: reference
updated: 2026-12-30
related:
  - /characters/tools/best-practices: Écrire des outils qui fonctionnent à chaque fois
  - /characters/troubleshooting: Corriger l’appel lui-même
---

## Limites {#limits}

| | |
| --- | --- |
| Outils dans une session | 20, chacun avec un nom différent |
| Valeurs dans un outil | 20 |
| Nom | De 1 à 64 lettres, chiffres ou tirets bas. Il ne peut pas commencer par un chiffre. |
| Description | De 1 à 1 024 caractères |
| Choix dans un `enum` | 20, de 64 caractères au plus |
| Valeurs dans un `object` | 20 |
| Temps de réponse | De 1 à 8 secondes, et 4 si vous ne le changez pas |
| Serveurs dans une session | 1 |

## Relire les appels passés {#read-past-calls}

Après un appel, la conversation garde tous les outils exécutés. Dans la liste, `hasTools` indique les appels qui en ont utilisé.

::sample conversation-list

Ensuite, [récupérez une conversation](/characters/concepts#read-a-call-afterwards) pour tout lire. Un tour où le personnage a utilisé un outil ressemble à ceci :

::sample tool-call-history

```fields
toolCalls | array | optional | Chaque outil utilisé par le personnage, avec les valeurs envoyées.
toolResults | array | optional | Ce qui a été renvoyé, l’erreur éventuelle et le temps écoulé.
content | string or null | optional | Ce que le personnage a dit. La valeur est null s’il a seulement utilisé un outil.
```

## Quand un outil ne fonctionne pas {#when-a-tool-doesnt-work}

| | |
| --- | --- |
| Il ne s’exécute jamais | Indiquez dans la description quand l’utiliser. Ajoutez aussi une ligne à la personnalité. |
| Il dépasse le délai | Augmentez `timeoutSeconds`, jusqu’à 8, ou récupérez les données avant l’appel |
| Votre serveur ne peut pas rejoindre l’appel | Vérifiez `RUNWAYML_API_SECRET`. La session doit être `READY` ou `RUNNING`, sans autre serveur. |
| La page ne réagit pas | Placez votre écouteur dans `AvatarCall`, `AvatarProvider` ou `AvatarSession` |
| Les valeurs sont incorrectes | Vérifiez-les avec un schéma dans le navigateur, et dans votre fonction sur le serveur |
