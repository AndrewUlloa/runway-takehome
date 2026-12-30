---
outdated: true
title: Gemini Omni Flash
summary: Crée et modifie des vidéos 720p, de 3 à 10 secondes.
type: model
makes: video
added: 2026-07-01
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `gemini_omni_flash`
Prix: À partir de 0,10 $ par seconde
Durée: 3 à 10 secondes
Créé par: Google
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première image.
- Vidéo vers vidéo, pour modifier une vidéo ou la suivre.

Une vidéo d’entrée peut durer 10 secondes au maximum. Le résultat garde son orientation, horizontale ou verticale.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 4 000 caractères |
| Première et dernière image | Une image, comme première image |
| Images de référence | Jusqu’à 5 |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |
| Taille de la vidéo | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Tailles | `1280:720`, `720:1280` |

## Prix {#price}

| | |
| --- | --- |
| À partir d’un texte | 10 crédits par seconde, soit 0,10 $ |
| À partir d’une image | 10 crédits par seconde, plus 1 pour l’image |
| À partir d’une vidéo | 11 crédits par seconde envoyée, plus 1 par image de référence |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Google. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Google a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--gemini_omni_flash

### À partir d’une image {#from-an-image}

::sample image-to-video--gemini_omni_flash

### À partir d’une vidéo {#from-a-video}

::sample video-to-video--gemini_omni_flash
