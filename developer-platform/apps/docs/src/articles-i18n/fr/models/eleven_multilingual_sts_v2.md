---
outdated: true
title: Multilingual Speech to Speech
summary: Change la voix et garde l’émotion.
type: model
makes: audio
added: 2025-10-22
updated: 2026-12-30
related:
  - /guides/audio: Envoyer une requête et récupérer le son
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `eleven_multilingual_sts_v2`
Prix: 0,01 $ pour 3 secondes
Créé par: ElevenLabs
```

::playground

## Ce qu’il fait {#what-it-does}

- [Change la voix](/guides/audio) d’un enregistrement ou d’une vidéo.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Enregistrement | Un fichier audio ou une vidéo |
| Taille des vidéos et de l’audio | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Prix {#price}

| | |
| --- | --- |
| Audio | 1 crédit pour 3 secondes |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | ElevenLabs. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | ElevenLabs a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

### À partir d’un enregistrement {#from-a-recording}

::sample speech-to-speech

### À partir d’une vidéo {#from-a-video}

::sample speech-to-speech-video
