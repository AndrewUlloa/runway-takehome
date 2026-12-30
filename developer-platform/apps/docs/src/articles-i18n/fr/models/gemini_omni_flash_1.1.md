---
outdated: true
title: Gemini Omni Flash 1.1
summary: Des vidéos jusqu’en 4K, à partir de textes, d’images ou de clips.
type: model
makes: video
added: 2026-08-27
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `gemini_omni_flash_1.1`
Prix: À partir de 0,034 $ par seconde
Durée: 3 à 10 secondes
Créé par: Google
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première ou dernière image.
- Vidéo vers vidéo, pour modifier une vidéo ou la suivre.
- Modifiez une vidéo ou prolongez-la, avec `mode` réglé sur `edit` ou `extend`.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 4 000 caractères |
| Première et dernière image | Une première image, une dernière image ou les deux |
| Images de référence | Jusqu’à 5 |
| Vidéos de référence | Jusqu’à 3 |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |
| Taille de la vidéo | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Tailles | `640:360`, `360:640`, `1280:720`, `720:1280`, `1920:1080`, `1080:1920`, `3840:2160`, `2160:3840` |

## Prix {#price}

| | |
| --- | --- |
| 360p | 3,4 crédits par seconde, soit 0,034 $ |
| 720p | 10 crédits par seconde, soit 0,10 $ |
| 1080p | 15 crédits par seconde, soit 0,15 $ |
| 4K | 30 crédits par seconde, soit 0,30 $ |
| Chaque image | 1 crédit |
| Vidéo d’entrée | 1 crédit pour chacune de ses secondes |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Google. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Google a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--gemini_omni_flash_1.1

### À partir d’une image {#from-an-image}

::sample image-to-video--gemini_omni_flash_1.1

### À partir d’une vidéo {#from-a-video}

::sample video-to-video--gemini_omni_flash_1.1
