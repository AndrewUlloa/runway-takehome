---
title: HappyWan Prime
summary: HappyWan accéléré pour générer plus vite : audio natif, durée de 2 à 45 s, images clés, références image, vidéo et audio, édition et prolongation de vidéos. Sortie en 480p, 720p, 1080p ou 4K native (SDR ou HDR).
type: model
makes: video
added: 2026-12-07
updated: 2026-12-30
related:
  - /guides/video: Envoyer une requête et récupérer le clip
  - /guides/choose-a-model: Comparer les prix, les durées et les entrées
  - /assets/inputs: Formats et tailles acceptés
---

```facts
ID du modèle: `happywan_prime`
Prix: À partir de 0,068 $ par seconde
Durée: 2 à 45 secondes
Créé par: Alibaba
```

::playground

## Sortie 4K de HappyWan Prime {#happywan-prime-4k-output}

Pour `happywan_prime`, choisissez la 4K avec `ratio`, et non `resolution`. Réglez `dynamicRange` sur `"hdr"` pour le HDR, ou omettez-le pour le SDR (`"sdr"`). Le HDR nécessite la 4K. Sans `ratio`, `auto_1080p` reste sélectionné. Le modèle `happywan` standard n’accepte ni la 4K ni `dynamicRange`.

| Cadrage | 4K `ratio` | Entrées acceptées |
| - | - | - |
| Automatique | `auto_4k` | Tous les modes |
| 16:9 (UHD) | `3840:2160` | Texte et références |
| 17:9 (DCI) | `4096:2160` | Texte et références |
| 4:3 | `3336:2502` | Texte, références et images clés |
| 1:1 | `2880:2880` | Texte, références et images clés |
| 3:4 | `2502:3336` | Texte, références et images clés |
| 9:16 | `2160:3840` | Texte, références et images clés |
| 21:9 | `4410:1890` | Texte, références et images clés |

Par exemple, demandez cinq secondes de HDR UHD avec [texte vers vidéo](/api/text-to-video) :

::sample happywan-hdr

Avec [image vers vidéo](/api/image-to-video), une seule URI `promptImage` ou un tableau dont `position` vaut `first` ou `last` fournit les images clés. Pour guider le style sans fixer d’image, utilisez un tableau d’images **sans** `position`. Par exemple, cette requête utilise une image de référence en SDR 4K DCI :

::sample happywan-image

Avec [vidéo vers vidéo](/api/video-to-video), le mode `reference` accepte tous les formats ci-dessus. Les éditions et les prolongations gardent le cadrage d’origine : utilisez donc `auto_4k`. Une prolongation prend une `duration` pour les nouvelles images. Une édition suit la durée d’origine : n’indiquez pas `duration` :

::sample happywan-edit

Consultez les [exigences d’entrée](/assets/inputs), les [formats de sortie](/assets/outputs#happywan-prime-4k-video) et les [tarifs](/guides/pricing#video-generation-pricing).

## Limites d’entrée {#input-limits}

| | |
| --- | --- |
| Prompt | Jusqu’à 25 000 caractères |
| Première et dernière image | Une première image, une dernière image ou les deux |
| Images de référence | Jusqu’à 50 |
| Vidéos de référence | Jusqu’à 10, y compris celle que vous modifiez |
| Audio de référence | Jusqu’à 10 clips |
| Taille des images | 16 Mo par lien, 200 Mo par import, 5 Mo en data URI |
| Taille des vidéos et de l’audio | 32 Mo par lien, 200 Mo par import, 5 Mo en data URI |

## Tailles de sortie {#output-sizes}

| | |
| --- | --- |
| 480p | `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854` |
| 720p | `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112`, `720:1280` |
| 1080p | `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920` |
| 4K | `4410:1890`, `3840:2160`, `3336:2502`, `2880:2880`, `2502:3336`, `2160:3840`, `4096:2160` |
| Choisie pour vous | `auto_480p`, `auto_720p`, `auto_1080p`, `auto_4k` |

## Prix {#price}

| | |
| --- | --- |
| 480p | 6,8 crédits par seconde, soit 0,068 $ |
| 720p | 14 crédits par seconde, soit 0,14 $ |
| 1080p | 28 crédits par seconde, soit 0,28 $ |
| 4K | 51 crédits par seconde, soit 0,51 $ |
| 4K HDR | 59 crédits par seconde, soit 0,59 $ |
| Vidéo d’entrée | 4,08 ; 8,4 ; 16,8 ou 31 crédits de plus pour chacune de ses secondes, selon la taille |

## Règles d’utilisation {#usage-rules}

| | |
| --- | --- |
| Fournisseur | Alibaba. La [Politique d’utilisation](/policies/usage-rules) s’applique. |
| Personnes réelles | Demandez l’autorisation avant d’importer le visage ou la voix de quelqu’un. |
| Conditions supplémentaires | Aucune règle supplémentaire publiée |

## Essayer dans le code {#try-it-in-code}

### À partir d’un texte {#from-text}

::sample text-to-video--happywan_prime

### À partir d’une image {#from-an-image}

::sample image-to-video--happywan_prime

### À partir d’une vidéo {#from-a-video}

::sample video-to-video--happywan_prime
