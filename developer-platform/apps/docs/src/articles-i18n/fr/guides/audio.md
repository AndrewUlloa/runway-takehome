---
title: Créer de la parole, de la musique et des sons
summary: Transformez un texte en parole, une description en musique ou un clip muet en clip sonore.
type: guide
updated: 2026-12-30
related:
  - /characters/custom-voice: Utiliser votre propre voix
  - /guides/pricing: Les prix au caractère, à la seconde ou au morceau
  - /assets/inputs: Les formats audio acceptés
---

## Lire un texte à voix haute {#read-a-script-aloud}

Choisissez une voix avec son `presetId`. Avec les modèles Eleven v3 et v4, vous pouvez ajouter des indications entre crochets, comme `[laughs]` ou `[whispers]`.

::sample text-to-speech

Vous pouvez aussi utiliser une [voix que vous avez conçue ou clonée](/characters/custom-voice).

## Créer de la musique {#make-music}

Décrivez le morceau et fixez sa durée en secondes. Mettez `instrumental` sur `true` pour ne pas avoir de voix.

::sample text-to-music

## Créer un effet sonore {#make-a-sound-effect}

::sample sound-effect

Avec `loop`, la fin s’enchaîne avec le début.

## Ajouter du son à une vidéo {#add-sound-to-a-video}

Mirelo regarde votre clip et crée un son assorti. Vous obtenez l’audio seul, pas une nouvelle vidéo.

::sample video-to-audio

## Changer de voix {#change-a-voice}

Gardez les mots et l’émotion, et changez la voix.

::sample speech-to-speech

Cela fonctionne aussi avec le son d’une vidéo.

::sample speech-to-speech-video

## Traduire une voix {#translate-speech}

Indiquez la langue dans `targetLang`.

::sample voice-dubbing

## Supprimer le bruit de fond {#remove-background-noise}

::sample voice-isolation

## Séparer les éléments d’un enregistrement {#pull-a-recording-apart}

Décrivez ce qu’il faut modifier ou extraire. Les SDK officiels n’ont pas encore de méthode pour cela : les exemples envoient donc la requête directement.

::sample audio-to-audio
