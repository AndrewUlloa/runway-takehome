---
title: Voix personnalisées
summary: Concevez ou clonez une voix, puis utilisez-la pour générer de la parole ou attribuez-la à un personnage.
type: guide
updated: 2026-12-30
related:
  - /guides/audio: Tout ce que vous pouvez faire d’autre avec le son
  - /characters/concepts#voice-configuration: Les voix prêtes à l’emploi
  - /policies/usage-rules: Les règles de chaque modèle
---

L’API Voices permet de concevoir une voix à partir d’un prompt textuel ou d’en cloner une à partir d’un échantillon audio. Utilisez une voix prête pour générer de la parole seule ou attribuez-la à un avatar.

## Conception de voix {#voice-design}

Créez une voix en décrivant les caractéristiques souhaitées. Le prompt doit préciser le ton, l’accent, le rythme et la personnalité.

::sample design-voice

| Paramètre | Type | Description |
| - | - | - |
| `name` | chaîne | Un nom pour la voix (100 caractères maximum). |
| `from.type` | `"text"` | Indique une conception de voix à partir d’un prompt textuel. |
| `from.prompt` | chaîne | Une description des caractéristiques vocales souhaitées, d’au moins 20 caractères. |
| `from.model` | chaîne | Le modèle de conception de voix. Utilisez `eleven_ttv_v3` (le plus récent) ou `eleven_multilingual_ttv_v2`. |

## Clonage de voix {#voice-cloning}

Clonez une voix à partir d’un échantillon audio. Pour de meilleurs résultats, fournissez un enregistrement net, avec peu de bruit de fond et un ton varié.

::sample clone-voice

L’échantillon doit durer entre 10 secondes et 5 minutes. Vous pouvez passer une URL HTTPS publique ou une URI de téléversement `runway://` (jusqu’à 10 Mo), ou une data URI `data:audio/...` (jusqu’à 5 Mo).

## État de la voix {#voice-status}

La création d’une voix est asynchrone. Après l’appel à `create`, interrogez la voix jusqu’à ce que son état soit `READY`.

::sample voice-status

| Statut | Description |
| - | - |
| `PROCESSING` | La voix est en cours de génération. Interrogez l’API jusqu’à ce qu’elle soit prête. |
| `READY` | La voix est prête. Une `previewUrl` est disponible. |
| `FAILED` | La génération a échoué. Consultez `failureReason`. |

## Générer de la parole avec une voix personnalisée {#generating-speech-with-a-custom-voice}

Une fois la voix `READY`, utilisez son ID avec le [point de terminaison de synthèse vocale](/api/text-to-speech). Les voix personnalisées fonctionnent avec `eleven_v4`, `eleven_v4_turbo`, `eleven_v3` et `eleven_multilingual_v2`.

Envoyez le corps de requête suivant à `POST /v1/text_to_speech`, en remplaçant l’ID d’exemple par l’`id` renvoyé par l’API Voices :

::sample speech-with-custom-voice

La voix doit appartenir au même projet API que la requête. Les voix encore à l’état `PROCESSING`, en échec ou supprimées ne peuvent pas servir à générer de la parole.

La réponse contient un ID de tâche. Interrogez `GET /v1/tasks/{id}` jusqu’à l’état `SUCCEEDED`, puis lisez l’URL de l’audio généré dans `output`. Consultez [l’interrogation des tâches et les méthodes auxiliaires des SDK](/api-details/sdks).

Seed Audio utilise un extrait `reference-audio` au lieu de l’ID d’une voix enregistrée. Le point de terminaison parole vers parole n’accepte que les voix prédéfinies.

## Attribuer une voix personnalisée à un avatar {#assigning-a-custom-voice-to-an-avatar}

Une fois la voix prête, attribuez-la à un avatar en définissant le type de voix sur `custom` et en indiquant l’ID de la voix.

::sample avatar-set-voice

Vous pouvez aussi créer directement un avatar avec une voix personnalisée :

::sample avatar-with-custom-voice

## Lister les voix {#listing-voices}

Récupérez toutes les voix personnalisées de votre projet.

::sample voice-list

Vous pouvez aussi gérer les voix personnalisées dans le [portail développeur](/console/keys). Consultez la [référence de l’API](/api) pour tous les points de terminaison disponibles.
