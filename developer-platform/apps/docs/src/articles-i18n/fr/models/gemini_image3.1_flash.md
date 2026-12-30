---
outdated: true
title: Nano Banana 2
summary: Des images rapides, de 512 pixels à la 4K.
type: model
makes: image
added: 2026-07-17
updated: 2026-12-30
related:
  - /guides/image: Envoyer une requête et récupérer l’image
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `gemini_image3.1_flash`
Prix: À partir de 0,05 $ par image
Créé par: Google
```

::playground

## Ce qu’il fait {#what-it-does}

- [Des images](/guides/image) à partir d’un prompt, avec ou sans références.

L’API cite aussi des tailles 8K, mais leur prix n’est pas publié.

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 45 000 caractères |
| Images de référence | Jusqu’à 14 |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| 512 pixels | `512:512`, `416:624`, `624:416`, `432:592`, `592:432`, `448:576`, `576:448`, `384:672`, `672:384`, `768:336`, `256:1024`, `1024:256`, `176:1408`, `1408:176` |
| 1K | `1024:1024`, `832:1248`, `1248:832`, `864:1184`, `1184:864`, `896:1152`, `1152:896`, `768:1344`, `1344:768`, `1536:672`, `512:2048`, `2048:512`, `352:2816`, `2816:352` |
| 2K | `2048:2048`, `1696:2528`, `2528:1696`, `1792:2400`, `2400:1792`, `1856:2304`, `2304:1856`, `1536:2752`, `2752:1536`, `3168:1344`, `1024:4096`, `4096:1024`, `704:5632`, `5632:704` |
| 4K | `4096:4096`, `3392:5056`, `5056:3392`, `3584:4800`, `4800:3584`, `3712:4608`, `4608:3712`, `3072:5504`, `5504:3072`, `6336:2688`, `2048:8192`, `8192:2048`, `1408:11264`, `11264:1408` |
| Images par requête | 1 ou 4 |

## Prix {#price}

| | |
| --- | --- |
| 512 pixels | 5 crédits par image, soit 0,05 $ |
| 1K | 7 crédits par image, soit 0,07 $ |
| 2K | 11 crédits par image, soit 0,11 $ |
| 4K | 16 crédits par image, soit 0,16 $ |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Google. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Google a [ses propres règles](/policies/usage-rules#rules-from-the-models-maker). Vérifiez si elles s’appliquent à vous. |

## Essayer dans le code {#try-it-in-code}

::sample text-to-image--gemini_image3.1_flash
