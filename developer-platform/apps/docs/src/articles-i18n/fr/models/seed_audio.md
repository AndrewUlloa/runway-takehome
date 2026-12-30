---
outdated: true
title: Seed Audio 1.0
summary: De la parole, des effets sonores et des scènes entières à partir d’un texte.
type: model
makes: audio
added: 2026-06-30
updated: 2026-12-30
related:
  - /guides/audio: Envoyer une requête et récupérer le son
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `seed_audio`
Prix: 0,0025 $ par seconde
Créé par: ByteDance
```

::playground

## Ce qu’il fait {#what-it-does}

- [De la parole](/guides/audio) à partir d’un script.
- [Des effets sonores](/guides/audio) à partir d’une description.
- De la parole avec une voix tirée de votre enregistrement. [Demandez d’abord l’autorisation](/policies/usage-rules).

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 2 048 caractères |
| Audio de référence | Jusqu’à 3 clips |
| Taille de l’audio | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Sortie {#output}

| | |
| --- | --- |
| Fichiers | WAV, MP3, `ogg_opus` |
| Fréquence d’échantillonnage | 8 000 à 48 000 Hz |

## Prix {#price}

| | |
| --- | --- |
| Audio | 0,25 crédit par seconde, soit 0,0025 $ |
| Minimum à payer | 5 crédits |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | ByteDance. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | ByteDance a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

### Parole {#speech}

::sample text-to-speech--seed_audio

### Effets sonores {#sound-effects}

::sample sound-effect--seed_audio
