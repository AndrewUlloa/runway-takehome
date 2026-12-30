---
outdated: true
title: ElevenLabs Voice Isolation
summary: Supprime le bruit de fond autour d’une voix.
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
ID du modèle: `eleven_voice_isolation`
Prix: 0,01 $ pour 6 secondes
Créé par: ElevenLabs
```

::playground

## Ce qu’il fait {#what-it-does}

- [Nettoie un enregistrement](/guides/audio).

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Audio | Un fichier |
| Taille de l’audio | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Prix {#price}

| | |
| --- | --- |
| Audio | 1 crédit pour 6 secondes |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | ElevenLabs. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | ElevenLabs a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

::sample voice-isolation
