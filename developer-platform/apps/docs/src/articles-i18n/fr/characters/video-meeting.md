---
outdated: true
title: Réunion vidéo
summary: Invitez un personnage dans un appel Zoom, Google Meet ou Microsoft Teams.
type: guide
updated: 2026-12-30
related:
  - /characters/create-your-own: Créer un personnage pour vos réunions
  - /guides/api-keys: Limiter, remplacer ou désactiver une clé
---

## Avant de commencer {#before-you-start}

Il vous faut des [crédits](/console/billing), [une clé API](/console/keys) et le lien de votre réunion. Un exemple d’application de Runway, [Characters Meet](https://runway-characters-meet-production.up.railway.app/), fait le reste.

> [!WARNING] Utilisez une clé réservée à cet usage
> L’application garde votre clé dans votre navigateur. Créez une clé distincte, et désactivez-la quand vous avez fini.

## Envoyer un personnage {#send-a-character}

1. Ouvrez [Characters Meet](https://runway-characters-meet-production.up.railway.app/) et collez votre clé.
2. Collez le lien de la réunion.
3. Choisissez un personnage prêt à l’emploi. Pour le vôtre, choisissez **Custom** et collez son ID.
4. Choisissez **Send Character to Meeting**.

Le personnage rejoint la réunion comme tout le monde, en général en 5 secondes environ. Il entend la réunion, voit la vidéo et les noms affichés, et répond à voix haute.

## Écrire pour une réunion {#write-for-a-meeting}

Une réunion rassemble plusieurs personnes, dites donc au personnage quand se taire.

```text Personnalité
You are Noor, a guest in a team meeting.
Say hello once, in one sentence, when you join.
After that, speak only when someone says your name or asks you a question.
Use people's names when you can see them. Keep answers under 30 seconds.
If two people talk at once, wait.
```

## Couper le son ou quitter {#mute-or-leave}

Les commandes de l’application permettent de couper le son du personnage ou de terminer sa session. Terminer la session le retire de la réunion et arrête la facturation.

Dites à tous les participants qu’un personnage est présent et qu’il peut les voir et les entendre.

## Créer la vôtre {#build-your-own}

Le [code de l’exemple d’application](https://github.com/runwayml/runway-characters-meet) est public, vous pouvez donc partir de là.
