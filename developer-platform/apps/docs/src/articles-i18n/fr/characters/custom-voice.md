---
outdated: true
title: Voix personnalisées
summary: Décrivez une voix ou copiez-la depuis un enregistrement, puis utilisez-la pour la parole ou un personnage.
type: guide
updated: 2026-12-30
related:
  - /guides/audio: Tout ce que vous pouvez faire d’autre avec le son
  - /characters/concepts#the-voice: Les voix prêtes à l’emploi
  - /policies/usage-rules: Les règles de chaque modèle
---

## Décrire une voix {#describe-a-voice}

Dites comment la voix doit sonner : son ton, son accent, sa vitesse et son humeur. Écrivez au moins 20 caractères.

::sample design-voice

```fields
name | string | required | Le nom de la voix. Jusqu’à 100 caractères.
from.type | string | required | `text` pour une voix que vous décrivez.
from.prompt | string | required | Comment elle doit sonner.
from.model | string | required | `eleven_ttv_v3`, le plus récent, ou `eleven_multilingual_ttv_v2`.
```

## Copier une voix {#copy-a-voice}

Utilisez un enregistrement net d’une seule personne, avec peu de bruit et des intonations variées.

::sample clone-voice

| | |
| --- | --- |
| Durée | De 10 secondes à 5 minutes |
| Un lien web ou un [fichier importé](/assets/uploads) | Jusqu’à 10 Mo |
| Un URI de données | Jusqu’à 5 Mo |

> [!WARNING] Demandez d’abord l’accord
> Ne copiez une voix que si la personne a donné son accord.

## Attendre qu’elle soit prête {#wait-until-its-ready}

Une nouvelle voix prend un moment. Vérifiez-la jusqu’à ce que son statut soit `READY`.

::sample voice-status

| | |
| --- | --- |
| `PROCESSING` | En cours de création |
| `READY` | Vous pouvez l’utiliser. Lisez `previewUrl` pour l’écouter. |
| `FAILED` | Lisez `failureReason`, puis réessayez |

## Créer de la parole avec cette voix {#make-speech-with-it}

::sample speech-with-custom-voice

Vos propres voix fonctionnent avec `eleven_v4`, `eleven_v4_turbo`, `eleven_v3` et `eleven_multilingual_v2`. La voix et la requête doivent appartenir au même projet.

Deux cas sont différents. La conversion de parole en parole n’accepte que les voix prêtes à l’emploi. Seed Audio copie une voix depuis un enregistrement envoyé avec chaque requête, et n’utilise donc pas d’ID de voix.

## La donner à un personnage {#give-it-to-a-character}

::sample avatar-set-voice

Vous pouvez aussi régler la voix à la création du personnage :

::sample avatar-with-custom-voice

> [!NOTE] Ni caméra ni écran
> Un personnage doté d’une voix personnalisée ne voit pas [la caméra ou l’écran](/characters/screens) de la personne.

## Voir toutes vos voix {#see-all-your-voices}

::sample voice-list
