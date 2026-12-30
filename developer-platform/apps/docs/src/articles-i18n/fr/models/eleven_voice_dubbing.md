---
outdated: true
title: ElevenLabs Voice Dubbing
summary: Double une voix dans l’une des 29 langues proposées.
type: model
makes: audio
added: 2025-10-16
updated: 2026-12-30
related:
  - /guides/audio: Envoyer une requête et récupérer le son
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `eleven_voice_dubbing`
Prix: 0,01 $ pour 2 secondes
Créé par: ElevenLabs
```

::playground

## Ce qu’il fait {#what-it-does}

- [Double un enregistrement](/guides/audio).
- Garde la voix de chaque personne, sauf si vous réglez `disableVoiceCloning` sur `true`.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Audio | Un fichier |
| Taille de l’audio | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Prix {#price}

| | |
| --- | --- |
| Audio | 1 crédit pour 2 secondes |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | ElevenLabs. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | ElevenLabs a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

::sample voice-dubbing
