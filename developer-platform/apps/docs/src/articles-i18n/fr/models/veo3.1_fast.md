---
outdated: true
title: Veo 3.1 Fast
summary: Un Veo 3.1 plus rapide, avec du son et de la parole.
type: model
makes: video
added: 2025-10-15
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `veo3.1_fast`
Prix: À partir de 0,10 $ par seconde
Durée: 4, 6 ou 8 secondes
Créé par: Google
```

::playground

## Ce qu’il fait {#what-it-does}

- [Texte vers vidéo](/guides/video), à partir d’un prompt.
- [Image vers vidéo](/guides/video), avec votre image comme première ou dernière image.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 1 000 caractères |
| Première et dernière image | Une première image, une dernière image ou les deux |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| Tailles | `1280:720`, `720:1280`, `1080:1920`, `1920:1080` |

## Prix {#price}

| | |
| --- | --- |
| Avec du son | 15 crédits par seconde, soit 0,15 $ |
| Sans son | 10 crédits par seconde, soit 0,10 $ |
| Exemple | Une vidéo de huit secondes avec du son utilise 120 crédits, soit 1,20 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Google. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Google a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--veo3.1_fast

### À partir d’une image {#from-an-image}

::sample image-to-video--veo3.1_fast
