---
outdated: true
title: Notions de base
summary: Un avatar est le personnage. Une session est un appel avec lui. Tout le reste découle de ces deux notions.
type: concept
updated: 2026-12-30
related:
  - /characters/create-your-own: Créer un avatar
  - /characters/integration: Lancer une session depuis votre application
  - /characters/documents: Lui donner des connaissances
---

## Avatars et sessions {#avatars-and-sessions}

| | |
| --- | --- |
| Avatar | Le personnage lui-même : son image, sa voix, sa personnalité, ses documents. Vous le créez une fois. |
| Session | Un appel en direct entre une personne et un avatar. Vous en créez une pour chaque appel. |

Une session dure 5 minutes, sauf si vous réglez `maxDuration`. Vous pouvez choisir de 10 secondes à 30 minutes.

## Ce qui se passe pendant une session {#what-happens-in-a-session}

```states
# Préparation
NOT_READY: Runway prépare l’appel
READY: Vous pouvez vous connecter
# Pendant l’appel
RUNNING: La personne et l’avatar discutent
# Terminée
COMPLETED: L’appel s’est terminé normalement
FAILED: Consultez le code d’échec
CANCELLED: Vous l’avez arrêtée
```

Vérifiez la session environ une fois par seconde jusqu’à ce qu’elle soit `READY`. Si `queued` vaut true, elle attend une place.

Quand elle est `READY`, vous recevez une `sessionKey`. Elle sert à récupérer les informations qui relient le navigateur à l’appel.

> [!WARNING] Vous ne pouvez les récupérer qu’une fois
> Si la connexion échoue ensuite, créez une nouvelle session. L’ancienne n’est plus utilisable.

## Créer un avatar {#create-an-avatar}

Vous pouvez le faire dans le portail développeur, sous **Characters**, ou dans votre code. Le résultat est le même.

::sample support-avatar

### L’image {#the-picture}

- Utilisez un seul visage, tourné vers l’objectif et proche du centre.
- Choisissez une bonne lumière, sans rien devant le visage.
- 1088 par 704 pixels est une bonne taille.

Photos, dessins et mascottes conviennent tous. Si l’image montre une personne réelle, demandez d’abord son accord.

### La voix {#the-voice}

Des voix prêtes à l’emploi s’écoutent dans le portail développeur. En voici trois :

| | |
| --- | --- |
| `clara` | Douce et chaleureuse |
| `victoria` | Assurée et professionnelle |
| `vincent` | Calme et posée |

Vous pouvez aussi [concevoir ou cloner une voix](/characters/custom-voice).

## Changer pour un seul appel {#change-it-for-one-call}

La personnalité et les premiers mots d’un avatar sont ses valeurs par défaut. Envoyez-en d’autres avec une session pour saluer quelqu’un par son nom, ou pour parler de son compte à l’avatar. L’avatar lui-même ne change pas.

::sample session-with-overrides

```fields
personality | string | optional | Comment se comporter pendant cet appel. Jusqu’à 10 000 caractères.
startScript | string | optional | Ce qu’il dit en premier. Jusqu’à 2 000 caractères.
```

Modifier l’un ou l’autre peut allonger un peu la préparation de la session.

## Relire un appel ensuite {#read-a-call-afterwards}

L’ID de la session est aussi celui de la conversation, enregistrez-le donc. Après l’appel, il vous donne ce qui a été dit et un lien vers l’enregistrement.

::sample conversation-transcript

Le lien de l’enregistrement cesse de fonctionner après 24 à 48 heures. Demandez à nouveau la conversation pour en obtenir un autre. Sans enregistrement, `recordingUrl` vaut null.

> [!NOTE] Prévenez d’abord les personnes
> Une transcription et un enregistrement sont des données personnelles. Dites que vous les conservez avant le début de l’appel, et lisez [Données et conservation](/policies/data-and-retention).
