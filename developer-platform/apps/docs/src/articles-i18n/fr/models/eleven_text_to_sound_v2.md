---
outdated: true
title: ElevenLabs Sound Effects
summary: Des effets sonores à partir d’un texte, de 30 secondes au maximum.
type: model
makes: audio
added: 2025-10-09
updated: 2026-12-30
related:
  - /guides/audio: Envoyer une requête et récupérer le son
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `eleven_text_to_sound_v2`
Prix: À partir de 0,01 $ par seconde
Créé par: ElevenLabs
```

::playground

## Ce qu’il fait {#what-it-does}

- [Des effets sonores](/guides/audio) à partir d’une description.
- Un son qui se répète sans coupure, avec `loop` réglé sur `true`.

Sans `duration`, Runway réserve 30 crédits et vous rend ceux que vous n’utilisez pas.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 3 000 caractères |

## Sortie {#output}

| | |
| --- | --- |
| Durée | 0,5 à 30 secondes |

## Prix {#price}

| | |
| --- | --- |
| Son | 1 crédit par seconde, soit 0,01 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | ElevenLabs. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Conditions supplémentaires | ElevenLabs a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

::sample sound-effect--eleven_text_to_sound_v2
