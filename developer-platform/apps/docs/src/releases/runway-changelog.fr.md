Traduction française du journal des modifications de Runway, publié le 30 décembre 2026 sur https://docs.dev.runwayml.com/changelog/. Le texte original appartient à Runway. runway.ts le lit.

## Vidéos et audio de référence avec Muse Video 2

Dec 21, 2026 · Models

Muse Video 2 (`muse_video_2`) accepte maintenant `referenceVideos` et `referenceAudio` en [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), en plus des `references` d’images. Ajoutez jusqu’à 5 vidéos de référence, d’au moins 4 secondes chacune et de 30 secondes au maximum au total. Les vidéos sont redimensionnées et recadrées au format de sortie. Ajoutez jusqu’à 5 clips audio MP3 ou WAV. Mentionnez-les dans `promptText` avec `@Video1`, `@Video2`, `@Audio1` et `@Audio2`.

La sortie reste de 4 à 30 secondes en 720p avec audio généré, facturée 8 crédits par seconde de sortie, sans frais supplémentaires pour les références. Consultez [les champs et limites des références](/guides/models#muse-video-2-references).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=muse_video_2) · [Tarifs](/guides/pricing#price-muse_video_2)

## Tripo H3.5 sur Runway Dev

Dec 21, 2026 · Models

Tripo H3.5 (`tripo3d_h3_5`) est maintenant disponible sur Runway Dev. Générez un maillage 3D au format GLB à partir d’une description de 1 024 caractères au maximum avec `POST /v1/text_to_mesh`, ou à partir d’une à quatre vues du même objet avec `POST /v1/image_to_mesh`. Réglez `textureQuality` sur `standard` (par défaut), `detailed` ou `extreme`, et `geometryQuality` sur `standard` ou `detailed`. Réglez `faceLimit` de 1 000 à 2 000 000 de faces avec la géométrie standard, ou jusqu’à 5 000 000 avec la géométrie détaillée, et activez `autoSize` ou `upscale` si besoin. En image vers maillage, `textureAlignment` (`original_image` ou `geometry`) et `orientation` (`default` ou `align_image`) définissent comment le maillage suit les images de référence. Un maillage coûte par défaut 40 crédits (0,40 $) avec des textures standard, 30 sans textures, 50 avec des textures détaillées ou 60 avec des textures extrêmes ; la géométrie détaillée ajoute 15 crédits, jusqu’à 75 crédits (0,75 $). Consultez [le guide des modèles](/guides/models#3d-mesh-generation), [les tarifs](/guides/pricing#3d-generation-pricing) et [les images en entrée](/assets/inputs#3d-mesh-inputs).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_mesh?modelId=tripo3d_h3_5) · [Tarifs](/guides/pricing#price-tripo3d_h3_5)

## Seedance 2.6 sur Runway Dev

Dec 18, 2026 · Models

Seedance 2.6 (`seedance2_6`) est maintenant disponible sur Runway Dev. Le tout dernier modèle Seedance de ByteDance génère 4 à 30 secondes de vidéo en 720p, 1080p ou 4K à partir d’un texte, d’une première image avec dernière image facultative, ou d’une vidéo, avec audio généré en option. Réglez `ratio` sur l’une des 22 tailles en pixels, comme `1280:720` (par défaut), `1920:1080` ou `3840:2160` ; il n’y a pas de sortie en 480p. Réglez `duration` sur 4 à 30 secondes ou sur `auto`. Les prompts peuvent atteindre 15 000 caractères. Limites des références : jusqu’à 30 images, 10 vidéos et 10 clips audio ; vidéo vers vidéo réserve un emplacement vidéo à `promptVideo` et prend en charge les modes `reference`, `extend` et `edit`. Indiquez `outputFormat: "mov"` pour obtenir un `.mov` au lieu du `.mp4` par défaut. Le mode brouillon n’est pas pris en charge : utilisez `seedance2_5` pour cela. Facturé 32 crédits par seconde de sortie en 720p, 72 en 1080p et 117 en 4K, plus 16 (720p), 36 (1080p) ou 61 (4K) crédits par seconde de vidéo d’entrée et de référence ; les images et l’audio de référence sont gratuits. Minimum de 128 crédits par génération. Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) et [vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_6) · [Tarifs](/guides/pricing#price-seedance2_6)

## Sortie 4K SDR et HDR avec HappyWan Prime

Dec 18, 2026 · Models

HappyWan Prime (`happywan_prime`) prend en charge la 4K native en SDR et en HDR pour texte vers vidéo, image vers vidéo et vidéo vers vidéo. Réglez `ratio` sur `auto_4k` ou sur une taille en pixels prise en charge, et `dynamicRange` sur `sdr` (par défaut) ou `hdr`. Le texte et les références acceptent l’UHD (`3840:2160`) et le DCI (`4096:2160`) ; les images clés excluent les deux. Les retouches et les prolongations utilisent `auto_4k`. Les deux plages renvoient un MP4 HEVC 10 bits. Les durées restent de 2 à 45 secondes. Chaque seconde de sortie coûte 51 crédits en SDR ou 59 en HDR, plus 31 crédits par seconde de vidéo d’entrée. Consultez [les formats 4K et des exemples](/guides/models#happywan-prime-4k-output).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=happywan_prime) · [Tarifs](/guides/pricing#price-happywan_prime-4k-sdr)

## Krea Image 3 sur Runway Dev

Dec 17, 2026 · Models

Krea Image 3 (`krea_image_3`) est maintenant disponible sur Runway Dev. Générez et retouchez des images 2K à partir de prompts de 5 000 caractères au maximum, avec jusqu’à 7 images de référence que vous désignez par leur ordre dans le prompt (la première image, la deuxième image, et ainsi de suite). `ratio` est l’une des 10 tailles en pixels de `3136:1344` (21:9) à `1536:2736` (9:16), ou `auto`, qui suit la forme de la première image de référence et vaut `2048:2048` sans image de référence. Réglez `thinkingMode` sur `high` pour planifier plus en détail les scènes et mises en page complexes (`fast` par défaut), et `variant` sur `jam` pour privilégier la vitesse plutôt que la qualité (`berry` par défaut). `negativePromptText` est une indication de 1 024 caractères au maximum, et `seed` rend les résultats reproductibles. Facturé 6 crédits par image, quels que soient le format, le mode de réflexion, la variante ou le nombre de références. Consultez [les images en entrée](/assets/inputs#krea-image-3-inputs) et [le point de terminaison texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=krea_image_3) · [Tarifs](/guides/pricing#price-krea_image_3)

## Fish Audio S2.1 Pro sur Runway Dev

Dec 17, 2026 · Models

Fish Audio S2.1 Pro (`fish_s2_1_pro`) est maintenant disponible sur Runway Dev. Générez une parole expressive à partir de scripts de 5 000 caractères au maximum, et modelez l’interprétation avec des indications entre crochets comme `[curious]` ou `[confident]`. Choisissez l’une des sept voix prédéfinies avec `voice: { "type": "fish-preset", "presetId": "<voice>" }` : `sarah` (par défaut), `adrian`, `selene`, `ethan`, `hannah`, `jordan` ou `laura`. Réglez `format` sur `mp3` (par défaut) ou `wav`. Facturé 4 crédits pour 1 000 caractères (1 crédit pour 250), arrondi au crédit supérieur à chaque requête, avec un minimum de 1 crédit. Pour commencer, utilisez le point de terminaison [synthèse vocale](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=fish_s2_1_pro) · [Tarifs](/guides/pricing#price-fish_s2_1_pro)

## Fish Audio Drama 3 sur Runway Dev

Dec 17, 2026 · Models

Fish Audio Drama 3 (`fish_drama_3`) est maintenant disponible sur Runway Dev. Dirigez une parole expressive réplique par réplique dans des scripts de 5 000 caractères au maximum, avec des indications entre crochets comme `[barely holding it together]` ou `[small laugh]`, ou en entourant des mots de `<whisper>...</whisper>`. Choisissez l’une des sept voix prédéfinies avec `voice: { "type": "preset", "presetId": "<voice>" }` : `sarah` (par défaut), `adrian`, `selene`, `ethan`, `hannah`, `jordan` ou `laura`. Réglez `outputFormat` sur `mp3` (par défaut) ou `wav`. Facturé 4 crédits pour 1 000 caractères (1 crédit pour 250), arrondi au crédit supérieur à chaque requête, avec un minimum de 1 crédit. Pour commencer, utilisez le point de terminaison [synthèse vocale](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=fish_drama_3) · [Tarifs](/guides/pricing#price-fish_drama_3)

## Muse Image 2 sur Runway Dev

Dec 16, 2026 · Models

Muse Image 2 (`muse_image_2`) est maintenant disponible sur Runway Dev. Le modèle d’image de Meta génère des images à partir de texte, ou retouche et combine jusqu’à 10 images de référence. Les prompts acceptent jusqu’à 32 000 caractères. Réglez `outputCount` de 1 à 10 (1 par défaut) et `outputFormat` sur `png` (par défaut), `jpeg` ou `webp`.

Le champ obligatoire `ratio` accepte `2464:1056`, `2048:1152`, `1920:1280`, `1792:1344`, `1760:1408`, `1600:1600`, `1408:1760`, `1344:1792`, `1280:1920`, `1152:2048`, `1056:2464` ou `auto` pour un cadrage choisi d’après le prompt. Facturé 1 crédit par image, sans frais supplémentaires pour les images de référence. Utilisez [texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post) et consultez [les exigences d’entrée](/assets/inputs#muse-image-2-inputs).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=muse_image_2) · [Tarifs](/guides/pricing#price-muse_image_2)

## Muse Video 2 sur Runway Dev

Dec 16, 2026 · Models

Muse Video 2 (`muse_video_2`) est maintenant disponible sur Runway Dev. Le modèle vidéo de Meta génère 4 à 30 secondes de vidéo 720p avec audio généré à partir d’un prompt texte et de 20 images de référence au maximum. Les prompts acceptent jusqu’à 32 000 caractères. `duration` vaut 10 secondes par défaut. Réglez `ratio` sur `1680:720`, `1280:720` (par défaut), `960:720`, `720:720`, `720:960` ou `720:1280`.

Facturé 8 crédits par seconde de sortie. Utilisez [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) et consultez [Muse Video 2](/guides/models#muse-video-2-references) pour les champs de référence et les limites d’entrée actuels.

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=muse_video_2) · [Tarifs](/guides/pricing#price-muse_video_2)

## ACE Music v1 sur Runway Dev

Dec 16, 2026 · Models

ACE Music v1 (`ace_music_v1`) est maintenant disponible sur Runway Dev. Générez des chansons complètes de 6 minutes au maximum à partir d’une description de 2 000 caractères au maximum : genre, ambiance, instruments, tempo et style vocal. Fournissez vos propres `lyrics`, jusqu’à 5 000 caractères, avec des balises de section comme `[Verse]` et `[Chorus]` pour structurer la chanson, ou omettez-les et le modèle écrit les siennes. Réglez `instrumental` sur `true` pour un morceau sans voix ; ce réglage ne peut pas être combiné avec `lyrics`. `duration` prend un nombre entier de secondes de 30 à 360 ; sans cette valeur, le modèle choisit une durée adaptée au prompt et aux paroles. Réglez `format` sur `mp3` (par défaut), `wav` ou `flac`. Facturé 12 crédits par chanson. Pour commencer, utilisez le point de terminaison [texte vers musique](/api#tag/Start-generating/paths/~1v1~1text_to_music/post). Pour les requêtes avec un prompt seul, vous pouvez aussi passer par `input.type: "music"` avec le [Model Router audio](/model-routers/generating#generate-audio) ; appelez directement le point de terminaison texte vers musique pour transmettre `lyrics`, `instrumental` ou `format`.

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_music?modelId=ace_music_v1) · [Tarifs](/guides/pricing#price-ace_music_v1)

## Mirelo SFX 2.1 sur Runway Dev

Dec 15, 2026 · Models

Mirelo SFX 2.1 (`mirelo_sfx_2_1`) est maintenant disponible sur Runway Dev. Le tout dernier modèle d’effets sonores de Mirelo génère rapidement un son stéréo de haute qualité à partir d’une description de 2 000 caractères au maximum, ou un son synchronisé avec une vidéo de 600 secondes au maximum grâce au point de terminaison vidéo vers audio, qui renvoie uniquement l’audio. `duration` est obligatoire : de 0,1 à 600 secondes à partir d’un texte, ou de 1 à 600 secondes à partir d’une vidéo, sans dépasser la durée de la vidéo. Demandez jusqu’à 4 variantes avec `numVariants`, listez les sons à éviter dans `negativePrompt`, réglez `format` sur `mp3` (par défaut) ou `wav`, et indiquez `seed` pour des résultats reproductibles. À partir d’une vidéo, `promptText` est facultatif et `preserveSpeech` conserve les dialogues de la vidéo. Facturé 2 crédits par seconde d’audio et par variante, arrondi au crédit supérieur, avec un minimum de 1 crédit. Pour commencer, utilisez le point de terminaison [effet sonore](/api#tag/Start-generating/paths/~1v1~1sound_effect/post) ou [vidéo vers audio](/api#tag/Start-generating/paths/~1v1~1video_to_audio/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/sound_effect?modelId=mirelo_sfx_2_1) · [Tarifs](/guides/pricing#price-mirelo_sfx_2_1)

## PixVerse V7 sur Runway Dev

Dec 15, 2026 · Models

PixVerse V7 (`pixverse_v7`) est maintenant disponible sur Runway Dev. Générez 3 à 60 secondes de vidéo en `480p`, `720p` (par défaut), `1080p` ou `2k`, avec un audio natif que vous pouvez activer ou non (`audio` vaut `true` par défaut, sans frais supplémentaires). Utilisez [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) à partir d’un prompt seul ou avec jusqu’à 30 images, 5 vidéos et 5 audios de référence ; [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) à partir d’une première image ; ou [vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) avec un clip principal MP4 ou MOV et jusqu’à 4 vidéos de référence supplémentaires, 30 images et 5 clips audio. Désignez les références dans `promptText` avec `@Image1`, `@<tag>`, `@Video1` et `@Audio1`. Facturé 3,552 crédits par seconde en 480p, 7,104 en 720p, 14,208 en 1080p et 26,64 en 2k, pour les secondes de sortie et de vidéo de référence cumulées, arrondi au crédit supérieur ; les références d’images et d’audio n’ajoutent aucun coût. Consultez [les références et points de terminaison de PixVerse V7](/guides/models#pixverse-v7-references-and-endpoints).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=pixverse_v7) · [Tarifs](/guides/pricing#price-pixverse_v7) · [Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=pixverse_v7)

## Kling 4.5 sur Runway Dev

Dec 14, 2026 · Models

Kling 4.5 (`kling_4_5`) est maintenant disponible sur Runway Dev. Générez 3 à 45 secondes de vidéo 1080p (ou `duration: "auto"` pour déduire la durée du prompt, 30 secondes par défaut) avec audio natif, à partir d’un texte ou d’une première et d’une dernière image. Les prompts acceptent jusqu’à 52 000 caractères en anglais ou 22 000 dans une autre langue (les prompts mixtes partagent la limite). Texte vers vidéo accepte 12 valeurs de `ratio` en pixels, en 480p et en 1080p (`1920:1080` par défaut), ainsi que `auto_480p` et `auto_1080p` pour un cadrage guidé par le prompt. Image vers vidéo accepte `auto_1080p` (par défaut) ou `auto_480p` et garde le format de l’image d’entrée. Indiquez `draft: true` ou un format 480p pour un aperçu. Améliorez-le en 1080p dans les 14 jours avec `draftTaskId` en texte vers vidéo. Facturé 6,6 crédits par seconde en 480p (brouillon) et 24,6 crédits par seconde en 1080p (direct ou amélioré), arrondi au crédit supérieur. Consultez [le mode brouillon de Kling 4.5](/guides/models#kling-45-draft-mode). Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) et [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=kling_4_5) · [Tarifs](/guides/pricing#price-kling_4_5)

## Nano Banana 3 : retouches avec masque, arrière-plans et designs SVG

Dec 11, 2026 · Models

Nano Banana 3 (`nano_banana_3`) renvoie maintenant des images PNG et accepte `maskUri` pour retoucher une partie d’une image de référence, `background` (`transparent` ou `opaque`) et `outputFormat: "svg"` pour un design modifiable dont le texte et les formes sont des éléments SVG. Les retouches avec masque sont rendues en 1K et facturées au prix 1K ; les designs SVG sont en 1K ou 2K et facturés 24 crédits chacun. Consultez [les retouches avec masque, arrière-plans et designs SVG](/guides/models#nano-banana-3-mask-edits-backgrounds-and-svg-designs).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=nano_banana_3) · [Tarifs](/guides/pricing#price-nano_banana_3)

## Nano Banana 3 Layers sur Runway Dev

Dec 8, 2026 · Models

Nano Banana 3 Layers (`nano_banana_3_layers`) est maintenant disponible sur Runway Dev. Le modèle de calques de Google sépare une image source en calques PNG transparents et modifiables, avec un prompt facultatif qui décrit les éléments à séparer. Le champ `layers` de la tâche terminée donne la position de chaque calque sur l’image source. Facturé 24 crédits par décomposition, quel que soit le nombre de calques renvoyés. Consultez [les sorties en calques](/guides/models#nano-banana-3-layers). Pour commencer, utilisez le point de terminaison [texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

## Nano Banana 3 Upscale sur Runway Dev

Dec 8, 2026 · Models

Nano Banana 3 Upscale (`nano_banana_3_upscale`) est maintenant disponible sur Runway Dev. L’outil d’agrandissement de Google prend une image et une valeur `resolution` de `2k` (par défaut), `4k` ou `8k`, et garde le format de l’image. L’image doit être plus petite que la taille choisie : une demande pour une taille déjà atteinte renvoie une erreur 400. Facturé 6 crédits par image 2K, 12 par image 4K et 35 par image 8K. Pour commencer, utilisez le point de terminaison [agrandissement d’image](/api#tag/Start-generating/paths/~1v1~1image_upscale/post).

## Nano Banana 3 sur Runway Dev

Dec 8, 2026 · Models

Nano Banana 3 (`nano_banana_3`) est maintenant disponible sur Runway Dev. Le modèle d’image de Google génère des images à partir d’un prompt de 45 000 caractères au maximum, et retouche ou combine jusqu’à 14 images de référence, chacune avec un `tag` facultatif que vous pouvez mentionner dans le prompt. Sortie en 1K, 2K, 4K ou 8K : `ratio` est la taille de sortie exacte en pixels, comme `1344:756` pour du 16:9 en 1K ou `8192:8192` pour une image 8K carrée. Les tailles de Nano Banana 3 diffèrent légèrement de celles de Nano Banana 2.1. `thinkingLevel` vaut `minimal`, `medium` (par défaut) ou `high`, et `outputCount` va de 1 à 4. Facturé 4 crédits par image 1K, 6 en 2K, 12 en 4K et 35 en 8K, multiplié par `outputCount`. Pour commencer, utilisez le point de terminaison [texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=nano_banana_3) · [Tarifs](/guides/pricing#price-nano_banana_3)

## HappyWan sur Runway Dev

Dec 7, 2026 · Models

HappyWan (`happywan`) est maintenant disponible sur Runway Dev. Le successeur de WAN 3.0, par Alibaba, génère 2 à 45 secondes de vidéo avec audio natif à partir d’un prompt texte, d’une image de départ, ou d’une première et d’une dernière image clé. Fournissez jusqu’à 50 images, 10 vidéos et 10 audios de référence pour garder des personnages et un style cohérents, ou retouchez et prolongez une vidéo d’entrée. Sortie en 480p, 720p ou 1080p. Facturé 5 crédits par seconde en 480p, 10 en 720p et 20 en 1080p, pour chaque seconde de sortie et de vidéo d’entrée. Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) et [vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=happywan) · [Tarifs](/guides/pricing#price-happywan)

## HappyWan Prime sur Runway Dev

Dec 7, 2026 · Models

HappyWan Prime (`happywan_prime`) est maintenant disponible sur Runway Dev. C’est un HappyWan accéléré pour une génération plus rapide, avec les mêmes entrées : 2 à 45 secondes de vidéo avec audio natif, des images clés, des références d’images, de vidéo et d’audio, ainsi que la retouche et la prolongation de vidéo. Sortie en 480p, 720p ou 1080p. Facturé 6,8 crédits par seconde de sortie en 480p, 14 en 720p et 28 en 1080p, plus 4,08, 8,4 et 16,8 crédits par seconde de vidéo d’entrée. Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) et [vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=happywan_prime) · [Tarifs](/guides/pricing#price-happywan_prime)

## Dernière utilisation des clés API

Dec 3, 2026 · Features

La page des clés API du [portail développeur](https://dev.runway.com) a une nouvelle colonne **Dernière utilisation**, qui indique quand chaque clé a envoyé une requête pour la dernière fois au cours des 30 derniers jours.

## 4K et HDR avec Kling 4.0

Dec 1, 2026 · Models

Kling 4.0 (`kling_4`) génère maintenant de la vidéo en 4K native et en HDR 10 bits. Pour la 4K, réglez `ratio` sur `3840:2160`, `2160:3840`, `2880:2880`, `4396:1884` ou `auto_4k`. Réglez `hdr` sur `true` pour une sortie HDR en 1080p ou en 4K. La 4K est facturée 54,9 crédits par seconde sans vidéo d’entrée et 32,9 avec. Le HDR ajoute 4,7 crédits par seconde de sortie en 1080p et 7,8 en 4K. Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) et [vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=kling_4) · [Tarifs](/guides/pricing#price-kling_4)

## Solde de crédits dans la barre supérieure du portail développeur

Dec 1, 2026 · Features

Le [portail développeur](https://dev.runway.com) affiche le solde de crédits de votre projet dans la barre supérieure de chaque page. Sélectionnez-le pour ajouter des crédits ou ouvrir Facturation.

## Nouvelle navigation du portail développeur

Nov 25, 2026 · Features

Le [portail développeur](https://dev.runway.com) a une barre latérale à la place de la barre de navigation supérieure. Clés API et Utilisation sont au premier niveau, Characters, Model Routers et Workflows sont sous Créer, et Facturation, Membres, Historique des requêtes et Connexions sont sous Réglages. Les URL des pages ne changent pas.

## Hunyuan 3D 3.1 Pro sur Runway Dev

Nov 23, 2026 · Models

Hunyuan 3D 3.1 Pro (`hunyuan_3d_3_1_pro`) est maintenant disponible sur Runway Dev. Générez un maillage 3D au format GLB à partir d’une description avec `POST /v1/text_to_mesh`, ou à partir d’une à huit vues du même objet avec `POST /v1/image_to_mesh`. Les options comprennent la géométrie sans texture, les matériaux PBR et un nombre de faces de 40 000 à 1 500 000. Facturé 38 à 83 crédits par maillage. Consultez [le guide des modèles](/guides/models#3d-mesh-generation), [les tarifs](/guides/pricing#3d-generation-pricing) et [les images en entrée](/assets/inputs#3d-mesh-inputs).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_mesh?modelId=hunyuan_3d_3_1_pro) · [Tarifs](/guides/pricing#price-hunyuan_3d_3_1_pro)

## Trellis 2 sur Runway Dev

Nov 23, 2026 · Models

Trellis 2 (`trellis_2`) est maintenant disponible sur Runway Dev. Générez un maillage 3D au format GLB à partir d’une seule image avec `POST /v1/image_to_mesh`. Réglez `resolution` sur 512, 1024 (par défaut) ou 1536 pour la géométrie, et `textureSize` sur 1024, 2048 (par défaut) ou 4096 pour les textures. Facturé 25, 30 ou 35 crédits par maillage, selon `resolution`. Consultez [le guide des modèles](/guides/models#3d-mesh-generation), [les tarifs](/guides/pricing#3d-generation-pricing) et [les images en entrée](/assets/inputs#3d-mesh-inputs).

[Essayer dans le Playground](https://dev.runway.com/endpoints/image_to_mesh?modelId=trellis_2) · [Tarifs](/guides/pricing#price-trellis_2)

## Tripo H3.1 sur Runway Dev

Nov 20, 2026 · Models

Tripo H3.1 (`tripo3d_h3_1`) est maintenant disponible sur Runway Dev. Générez un maillage 3D au format GLB à partir d’une description avec `POST /v1/text_to_mesh`, ou à partir d’une à quatre vues du même objet avec `POST /v1/image_to_mesh`. Réglez `textureQuality` et `geometryQuality` sur `standard` ou `detailed`. Facturé 10 à 60 crédits par maillage : 20 par défaut à partir d’un texte et 30 à partir d’images. Consultez [le guide des modèles](/guides/models#3d-mesh-generation), [les tarifs](/guides/pricing#3d-generation-pricing) et [les images en entrée](/assets/inputs#3d-mesh-inputs).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_mesh?modelId=tripo3d_h3_1) · [Tarifs](/guides/pricing#price-tripo3d_h3_1)

## MiniMax H3 Image sur Runway Dev

Nov 20, 2026 · Models

MiniMax H3 Image (`minimax_h3_image`) est maintenant disponible sur Runway Dev. Générez des images à partir de prompts de 32 000 caractères au maximum, avec jusqu’à 16 images de référence et `outputCount` de 1 à 10. `ratio` est une taille `width:height` en 1K, 2K ou 4K pour `1:1`, `5:4`, `4:5`, `4:3`, `3:4`, `3:2`, `2:3`, `16:9`, `9:16`, `2:1`, `1:2`, `21:9`, `9:21`, `3:1` et `1:3`, ou bien `auto_1k`, `auto_2k` ou `auto_4k` pour laisser le modèle choisir le cadrage. Désignez les images de référence dans le prompt par leur ordre d’envoi (image 1, image 2, et ainsi de suite). Réglez `highspeed` sur `true` pour le modèle Highspeed, plus rapide. Facturé 3 à 18 crédits par image, ou 4 à 27 avec Highspeed, selon la résolution et le nombre d’images de référence envoyées. Une image 1K ou 2K à partir de texte seul coûte 3 crédits. Consultez [les tarifs](/guides/pricing#minimax-h3-image), [les images en entrée](/assets/inputs#minimax-h3-image-inputs) et [le point de terminaison texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=minimax_h3_image) · [Tarifs](/guides/pricing#price-minimax_h3_image)

## Membres de l’espace de travail

Nov 20, 2026 · Features

`GET /v1/organization/webapp/members` liste les membres des espaces de travail de l’application web Runway que votre organisation administre : membres actuels, invitations en attente et membres retirés. Chaque ligne indique le rôle et le statut de la personne, ainsi que les dates d’ajout, de retrait et de dernière activité. Pour commencer, consultez [Prendre un instantané des membres de l’espace de travail](/usage/workspace-reporting#take-a-snapshot-of-workspace-members).

## Étiquettes de requête

Nov 18, 2026 · Features

Les requêtes de génération peuvent maintenant porter des étiquettes dans l’en-tête `X-Runway-Tags`, et `POST /v1/organization/usage` peut filtrer et ventiler l’utilisation des crédits selon ces étiquettes. Une étiquette est un libellé comme `campaign-q4` ou une paire `key:value` comme `team:growth`. L’exécution d’un Workflow copie ses étiquettes sur chaque génération qu’elle lance. La même ventilation se trouve sur la [page Utilisation](https://dev.runway.com/usage) du portail développeur. Pour commencer, consultez [Étiquettes de requête](/usage/request-tags) et la [référence de l’API Organization](/api#tag/Organization).

## Seedance 2.5 Flash sur Runway Dev

Nov 16, 2026 · Models

Seedance 2.5 Flash (`seedance2_5_flash`) est maintenant disponible sur Runway Dev. Une version plus rapide et moins chère de Seedance 2.5, pour générer 4 à 30 secondes de vidéo en 480p ou 720p à partir d’un texte, d’une première image avec dernière image facultative, ou d’une vidéo, avec audio généré en option. Les prompts peuvent atteindre 15 000 caractères. Limites des références : jusqu’à 10 images, 5 vidéos et 5 clips audio ; vidéo vers vidéo réserve un emplacement vidéo à `promptVideo`. Indiquez `outputFormat: "mov"` pour obtenir un `.mov` au lieu du `.mp4` par défaut. Le 1080p et la 4K ne sont pas pris en charge : utilisez `seedance2_5` pour cela. Facturé 20 crédits par seconde de sortie en 720p et 13 en 480p, plus 10 (720p) ou 7 (480p) crédits par seconde de vidéo d’entrée et de référence ; les images et l’audio de référence sont gratuits. Minimum de 52 crédits par génération. Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) et [vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_5_flash)

## Seedream 5.5 et Seedream 5.5 Layers sur Runway Dev

Nov 12, 2026 · Models

Seedream 5.5 (`seedream5.5`) et Seedream 5.5 Layers (`seedream5.5_layers`) sont maintenant disponibles sur Runway Dev, tous deux avec [le point de terminaison texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

Seedream 5.5 génère et retouche des images à partir d’un prompt de 4 000 caractères au maximum, avec jusqu’à 10 images de référence et `outputCount` de 1 à 4. `ratio` est une taille `width:height` en 1K, 1,5K ou 2K pour huit formats (`1:1`, `4:3`, `3:4`, `16:9`, `9:16`, `3:2`, `2:3`, `21:9`), ou bien `auto_1k`, `auto_1.5k` ou `auto_2k` pour laisser le modèle choisir le format. `outputFormat` vaut `png` (par défaut) ou `jpeg`, et `background` peut être `transparent` (PNG uniquement) ou `opaque`. Facturé 2 crédits par image en 1K ou 1,5K et 4 crédits en 2K, plus 0,8 crédit par image de référence. Consultez [les exigences pour les images en entrée](/assets/inputs#seedream-55-inputs).

Seedream 5.5 Layers sépare une image source PNG ou JPEG en une image de base et des calques PNG transparents et modifiables, avec un prompt facultatif, une résolution de `auto`, `1k`, `1.5k` ou `2k`, et `maxImages` de 2 à 100 (30 par défaut) pour limiter le nombre d’images renvoyées. Facturé par image renvoyée aux mêmes tarifs, auto étant au tarif 2K : une décomposition réserve des crédits pour `maxImages`, puis s’ajuste aux images renvoyées. Consultez [les sorties en calques](/guides/models#seedream-55-layers) et [les tarifs](/guides/pricing#image-generation-pricing).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5.5) · [Tarifs](/guides/pricing#price-seedream5.5)

## Voix personnalisées pour la synthèse vocale

Nov 11, 2026 · Models

Les voix personnalisées fonctionnent maintenant avec la synthèse vocale sur Eleven v4 (`eleven_v4`), Eleven v3 (`eleven_v3`) et Eleven Multilingual v2 (`eleven_multilingual_v2`). Concevez une voix à partir d’un prompt texte ou clonez-en une à partir d’un échantillon audio avec l’API Voices. Une fois la voix `READY`, transmettez son ID à `POST /v1/text_to_speech` sous la forme `voice: { "type": "custom", "id": "<voice-id>" }`. La voix doit appartenir au même projet API que la requête. Voix vers voix n’accepte toujours que les voix prédéfinies. Pour commencer, consultez [Voix personnalisées](/characters/custom-voice) et [le point de terminaison synthèse vocale](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=eleven_v4) · [Tarifs](/guides/pricing#price-eleven_v4)

## Seedance 2.5 en 4K

Nov 11, 2026 · Models

Seedance 2.5 (`seedance2_5`) prend maintenant en charge la sortie 4K pour texte vers vidéo, image vers vidéo et vidéo vers vidéo en mode référence. Réglez `ratio` sur une taille 4K en pixels comme `3840:2160` (16:9) ou `2160:3840` (9:16). Facturé 110 crédits par seconde de sortie, plus 57 crédits par seconde de vidéo d’entrée et de référence, avec le même minimum de 80 crédits. Les aperçus de brouillon restent en 480p et les brouillons améliorés en 1080p. Consultez [les tarifs](/guides/pricing#video-generation-pricing), [les exigences d’entrée](/assets/inputs) et [le point de terminaison texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_5) · [Tarifs](/guides/pricing#price-seedance2_5-4k)

## Seedream 5 Pro Layers facturé par image renvoyée

Nov 11, 2026 · Models

Seedream 5 Pro Layers (`seedream5_pro_layers`) est maintenant facturé par image renvoyée au lieu de 18 crédits par décomposition : 3 crédits par image en 1K ou 1,5K, et 5 crédits par image en 2K ou auto, en comptant l’image de base et chaque calque. Une décomposition réserve des crédits pour le plus grand nombre d’images qu’elle peut renvoyer (17), puis s’ajuste aux images renvoyées. Consultez [les tarifs](/guides/pricing#image-generation-pricing).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_pro_layers) · [Tarifs](/guides/pricing#price-seedream5_pro_layers)

## Eleven v4 Turbo sur Runway Dev

Nov 10, 2026 · Models

Eleven v4 Turbo (`eleven_v4_turbo`) est maintenant disponible sur Runway Dev. Une version plus rapide et moins chère d’Eleven v4 pour une parole expressive, avec des balises audio comme `[laughs]`, `[whispers]` et `[pause]` dans le script. Les scripts peuvent atteindre 2 500 caractères, avec les voix prédéfinies de Runway ou une voix personnalisée de l’API Voices. Facturé 3 crédits pour 1 000 caractères, avec un minimum de 1 crédit. Pour commencer, utilisez le point de terminaison [synthèse vocale](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=eleven_v4_turbo) · [Tarifs](/guides/pricing#price-eleven_v4_turbo)

## Seedream 5 Pro Layers sur Runway Dev

Nov 10, 2026 · Models

Seedream 5 Pro Layers (`seedream5_pro_layers`) est maintenant disponible sur Runway Dev. Séparez une image en calques modifiables pour vos travaux de retouche. Envoyez une image source PNG ou JPEG au [point de terminaison texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post), avec un prompt facultatif et une résolution de `auto`, `1k`, `1.5k` ou `2k`. Les tâches réussies renvoient une image de base et des calques PNG transparents et modifiables, avec le nom des calques, leur ordre d’empilement et leurs limites quand ils sont fournis. Facturé 18 crédits par décomposition, quelle que soit la résolution ; consultez [les tarifs](/guides/pricing#image-generation-pricing) et [les exigences pour les images en entrée](/assets/inputs#seedream-layers-inputs).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_pro_layers) · [Tarifs](/guides/pricing#price-seedream5_pro_layers)

## Kling 4.0 Flash sur Runway Dev

Nov 5, 2026 · Models

Kling 4.0 Flash (`kling_4_flash`) est maintenant disponible sur Runway Dev. Générez 3 à 20 secondes de vidéo 720p (5 secondes par défaut) à partir d’un texte, d’une première image ou de références d’images et de vidéos, ou retouchez une vidéo source. Les sorties comprennent l’audio. Utilisez jusqu’à 10 images, première image comprise, et jusqu’à 5 vidéos totalisant 20 secondes au maximum, vidéo source comprise. Facturé 9,4 crédits par seconde de sortie sans vidéo d’entrée, ou 6,3 crédits par seconde de sortie plus la plus longue de ces deux durées : le total des vidéos d’entrée ou la sortie, arrondi au crédit supérieur. Consultez [les tarifs](/guides/pricing#video-generation-pricing) et [les exigences d’entrée](/assets/inputs). Pour commencer, utilisez le point de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) ou [vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=kling_4_flash) · [Tarifs](/guides/pricing#price-kling_4_flash)

## GPT Image 2.6 Flare sur Runway Dev

Nov 5, 2026 · Models

GPT Image 2.6 Flare (`gpt_image_2_6_flare`) est maintenant disponible sur Runway Dev. Générez des images PNG à partir de prompts de 32 000 caractères au maximum, avec jusqu’à 16 images de référence et `outputCount` de 1 à 10. Choisissez parmi 30 tailles `width:height` en pixels en 1K, 2K et 4K, ou `auto`. `quality` et `reasoningEffort` acceptent tous deux `low`, `medium` et `high` (par défaut). Les arrière-plans transparents sont pris en charge. Facturé 1 à 19 crédits par image, plus 1 crédit par image de référence pour chaque image générée. Consultez [les tarifs](/guides/pricing#image-generation-pricing) et [le point de terminaison texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=gpt_image_2_6_flare) · [Tarifs](/guides/pricing#price-gpt_image_2_6_flare)

## GPT Image 2.6 Sunburst sur Runway Dev

Nov 5, 2026 · Models

GPT Image 2.6 Sunburst (`gpt_image_2_6_sunburst`) est maintenant disponible sur Runway Dev. Générez des images PNG à partir de prompts de 32 000 caractères au maximum, avec jusqu’à 16 images de référence et `outputCount` de 1 à 10. Choisissez parmi 30 tailles `width:height` en pixels en 1K, 2K et 4K, ou `auto`. `quality` et `reasoningEffort` acceptent tous deux `low`, `medium` et `high` (par défaut). Les arrière-plans transparents sont pris en charge. Facturé 1 à 19 crédits par image, plus 1 crédit par image de référence pour chaque image générée. Consultez [les tarifs](/guides/pricing#image-generation-pricing) et [le point de terminaison texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=gpt_image_2_6_sunburst) · [Tarifs](/guides/pricing#price-gpt_image_2_6_sunburst)

## Gemini Omni 1.2 Flash sur Runway Dev

Nov 5, 2026 · Models

Gemini Omni 1.2 Flash (`gemini_omni_flash_1.2`) est maintenant disponible sur Runway Dev. Générez 3 à 15 secondes de vidéo en 360p, 720p, 1080p ou 4K, avec un prompt de 4 000 caractères au maximum. Partez d’un texte avec jusqu’à 5 images et 3 vidéos de référence, animez une première image avec dernière image facultative, ou utilisez les modes référence, prolongation et retouche de vidéo vers vidéo. Facturé 2, 7, 10 ou 21 crédits par seconde selon la résolution, plus le coût des images et de la vidéo d’entrée ; consultez [les tarifs](/guides/pricing#video-generation-pricing) et [les exigences d’entrée](/assets/inputs). Pour commencer, utilisez le point de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) ou [vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=gemini_omni_flash_1.2) · [Tarifs](/guides/pricing#price-gemini_omni_flash_1.2)

## Plugin Runway Dev

Oct 28, 2026 · Features

Le plugin Runway Dev est maintenant disponible pour Codex, Cursor, Grok Bot et Claude Code. Une seule installation prépare votre agent de code à développer avec Runway Dev. Le plugin contient le MCP Runway Dev, qui relie l’agent à votre compte pour qu’il puisse vérifier les modèles utilisables par votre projet, avec leurs limites et leurs prix, configurer des Model Routers, gérer des Characters et examiner les tâches en échec, ainsi que sept skills qui montrent à l’agent comment intégrer l’API avec les SDK officiels. Le plugin ne génère pas de médias : les générations s’exécutent dans votre application via l’API. Pour commencer, consultez [Installer le plugin Runway Dev](/guides/plugin).

## Ideogram Vector sur Runway Dev

Oct 28, 2026 · Models

Ideogram Vector (`ideogram_vector`) est maintenant disponible sur Runway Dev. Générez une illustration SVG redimensionnable à partir d’un prompt de 9 500 caractères au maximum, guidée par jusqu’à 5 images de référence, avec `seed` en option. `quality` vaut `low`, `medium` (par défaut) ou `high`, facturés 14, 17 et 22 crédits par SVG, ou 35 crédits en `high` avec des images de référence. Pour convertir une image source en dessin vectoriel, envoyez une `imageUri` à `POST /v1/image_to_vector`, avec `vectorizationMode` réglé sur `default` (par défaut) ou `simple` pour moins de formes ; la conversion est facturée 11 crédits par SVG. Pour commencer, utilisez le point de terminaison [texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=ideogram_vector) · [Tarifs](/guides/pricing#price-ideogram_vector)

## Débit binaire de Seedance 2.0

Oct 27, 2026 · Models

Seedance 2.0 (`seedance2`), Seedance 2.0 Fast (`seedance2_fast`) et Seedance 2.0 Mini (`seedance2_mini`) acceptent maintenant `bitrate` pour texte vers vidéo, image vers vidéo et vidéo vers vidéo. `bitrate` vaut `standard` par défaut, ce qui correspond à la sortie précédente. Réglez `bitrate` sur `high` pour garder plus de détails avec moins d’artefacts de compression, dans un fichier plus volumineux. Les deux réglages sont facturés au même tarif. Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) et [vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2) · [Tarifs](/guides/pricing#price-seedance2)

## Eleven Music v2.5 sur Runway Dev

Oct 26, 2026 · Models

Eleven Music v2.5 (`eleven_music_v2_5`) est maintenant disponible sur Runway Dev. Générez des chansons et des morceaux instrumentaux à partir d’une description de 4 100 caractères au maximum : genre, ambiance, instruments et voix. Les durées sont des secondes entières de 3 à 600 (30 par défaut) ; réglez `instrumental` sur `true` pour un morceau sans voix. Les prompts qui nomment des artistes ou des chansons précis sont refusés. Facturé 196 crédits pour 10 minutes de durée demandée, arrondi au crédit supérieur, avec un minimum de 1 crédit. Pour commencer, utilisez le point de terminaison [texte vers musique](/api#tag/Start-generating/paths/~1v1~1text_to_music/post), ou passez par `input.type: "music"` avec le [Model Router audio](/model-routers/generating#generate-audio).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_music?modelId=eleven_music_v2_5) · [Tarifs](/guides/pricing#price-eleven_music_v2_5)

## Guides des Workflows

Oct 26, 2026 · Features

Les Workflows ont maintenant des guides sur Runway Dev. Construisez un pipeline en plusieurs étapes sous forme de graphe de nœuds dans l’application Runway, publiez-le comme point de terminaison versionné, et exécutez toutes les étapes avec une seule requête à `POST /v1/workflows/{id}`. Pour commencer, consultez [Workflows](/workflows).

## Mirelo SFX 2.0 sur Runway Dev

Oct 23, 2026 · Models

Mirelo SFX 2.0 (`mirelo_sfx_2_0`) est maintenant disponible sur Runway Dev. Générez des effets sonores à partir d’une description de 2 000 caractères au maximum, ou un son synchronisé avec une vidéo grâce au nouveau point de terminaison vidéo vers audio, qui renvoie uniquement l’audio. `duration` est obligatoire : de 0,1 à 600 secondes à partir d’un texte, ou de 1 à 600 secondes à partir d’une vidéo, sans dépasser la durée de la vidéo. Demandez jusqu’à 4 variantes avec `numVariants`, listez les sons à éviter dans `negativePrompt`, réglez `format` sur `mp3` (par défaut), `wav` ou `flac`, et indiquez `seed` pour des résultats reproductibles. À partir d’une vidéo, `promptText` est facultatif et `preserveSpeech` conserve les dialogues de la vidéo. Facturé 2 crédits par seconde d’audio et par variante, arrondi au crédit supérieur, avec un minimum de 1 crédit. Pour commencer, utilisez le point de terminaison [effet sonore](/api#tag/Start-generating/paths/~1v1~1sound_effect/post) ou [vidéo vers audio](/api#tag/Start-generating/paths/~1v1~1video_to_audio/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/sound_effect?modelId=mirelo_sfx_2_0) · [Tarifs](/guides/pricing#price-mirelo_sfx_2_0)

## Kling 4.0 sur Runway Dev

Oct 23, 2026 · Models

Kling 4.0 (`kling_4`) est maintenant disponible sur Runway Dev. Générez une vidéo à partir d’un texte, d’une première image avec images intermédiaire et finale facultatives, ou de références d’images et de vidéos, ou retouchez une vidéo source. Les durées vont de 3 à 30 secondes (5 par défaut) en `720p` (par défaut) ou `1080p`. Choisissez la taille de sortie de texte vers vidéo avec un `ratio` en pixels (par exemple `1280:720`, `940:940` ou `1920:1080`), ou utilisez `auto_720p` / `auto_1080p` pour un cadrage choisi par le modèle. Image vers vidéo et vidéo vers vidéo acceptent les valeurs auto pour choisir la qualité tout en suivant le cadrage de l’entrée. Les images de la séquence et les images de référence sont limitées à 10 au total. Jusqu’à 5 vidéos de référence, de 30 secondes au maximum au total, peuvent guider le style, le mouvement ou la caméra. Vidéo vers vidéo suit la durée et le cadrage de la vidéo source. Les générations comprennent l’audio. Facturé 15,7 crédits par seconde en 720p et 23,5 en 1080p sans vidéo d’entrée. Avec une vidéo d’entrée, facturé 9,4 et 14,1 crédits par seconde sur la durée de sortie plus la plus longue de ces deux durées : le total des vidéos d’entrée ou la sortie, arrondi au crédit supérieur. Kling 4.0 est à -20 % jusqu’au 30 novembre 2026 UTC : 12,56 et 18,8 crédits par seconde sans vidéo d’entrée, et 7,52 et 11,28 avec. Consultez [les tarifs](/guides/pricing). Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) et [vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=kling_4) · [Tarifs](/guides/pricing#price-kling_4)

## Nano Banana 2 Lite sur Runway Dev

Oct 21, 2026 · Models

Nano Banana 2 Lite (`gemini_image3.1_flash_lite`) est maintenant disponible sur Runway Dev. Générez des images à partir de prompts de 5 500 caractères au maximum, ou retouchez-les avec jusqu’à 14 images de référence (jusqu’à cinq personnes et neuf objets). `outputCount` vaut 1 ou 4. Dix tailles de sortie 1K sont prises en charge. Facturé 4 crédits par image, multiplié par `outputCount`. Pour commencer, utilisez le point de terminaison [texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=gemini_image3.1_flash_lite) · [Tarifs](/guides/pricing#price-gemini_image3.1_flash_lite)

## Sortie MOV avec Seedance 2.5

Oct 21, 2026 · Models

Seedance 2.5 (`seedance2_5`) peut maintenant renvoyer un `.mov` au lieu du `.mp4` par défaut : indiquez `outputFormat: "mov"` en texte vers vidéo, image vers vidéo ou vidéo vers vidéo. Le MOV garde une plus grande précision des couleurs pour l’étalonnage et le compositing, et il est facturé au même tarif que le MP4. Les aperçus de brouillon et les brouillons améliorés restent en `.mp4`. Consultez [les sorties professionnelles](/guides/professional-outputs#editorial-containers). Pour commencer, utilisez le point de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post).

## Seedream 5.0 Flash sur Runway Dev

Oct 15, 2026 · Models

Seedream 5.0 Flash (`seedream5_flash`) est maintenant disponible sur Runway Dev. Générez et retouchez des images à partir d’un prompt de 4 000 caractères au maximum, avec jusqu’à 10 images de référence et `outputCount` de 1 à 4. `ratio` est une taille `width:height` en 1K ou 2K pour huit formats (`1:1`, `4:3`, `3:4`, `16:9`, `9:16`, `3:2`, `2:3`, `21:9`), ou `auto_1k` / `auto_2k` pour laisser le modèle choisir le format. `outputFormat` vaut `png` (par défaut) ou `jpeg`. Facturé 2 crédits par image dans les deux résolutions, multiplié par `outputCount`. Pour commencer, utilisez le point de terminaison [texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_flash) · [Tarifs](/guides/pricing#price-seedream5_flash)

## Kling sur Runway Dev

Oct 13, 2026 · Models

Kling est maintenant disponible sur Runway Dev. Kling 2.5 Turbo Pro (`kling2.5_turbo_pro`) génère à partir d’un texte ou d’une image de départ, avec dernière image facultative, en 5 ou 10 secondes (5 par défaut). Le `ratio` de texte vers vidéo est `1920:1080` (par défaut), `1440:1440` ou `1080:1920` (`1280:720`, `720:720` et `720:1280` sont toujours acceptés). Image vers vidéo suit l’image d’entrée. Facturé 12 crédits par seconde. Kling 3.0 Standard (`kling3.0_standard`), Kling 3.0 Pro (`kling3.0_pro`) et Kling 3.0 4K (`kling3.0_4k`) génèrent à partir d’un texte ou d’une première et d’une dernière image, pour 3 à 15 secondes (5 par défaut), avec audio facultatif (`audio` vaut true par défaut) et des prompts à plusieurs plans via `providerSettings.multiPrompt` (6 segments au maximum, 3 à 15 secondes au total). Le `ratio` de texte vers vidéo est `1280:720`, `720:1280` ou `960:960` (Standard), `1920:1080`, `1080:1920` ou `1440:1440` (Pro), et `3840:2160`, `2160:3840` ou `2880:2880` (4K). Facturé 9 crédits par seconde sans audio et 13 avec audio (Standard), 12 et 17 (Pro), et 43 dans les deux cas (4K). Kling O3 Standard (`klingO3_standard`), Kling O3 Pro (`klingO3_pro`) et Kling O3 4K (`klingO3_4k`) utilisent les mêmes formats et durées, et acceptent aussi jusqu’à 7 images de référence en image vers vidéo (les images clés comptent dans ce total) et la retouche en vidéo vers vidéo d’un clip de 10 secondes au maximum. O3 est facturé 13, 17 et 43 crédits par seconde, y compris quand `audio` vaut `false`. Vidéo vers vidéo avec Kling O3 est facturé par seconde de vidéo d’entrée. `cfgScale` (de 0 à 1, 0,5 par défaut) est disponible sur Kling 2.5 Turbo Pro et Kling 3.0. Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) et [vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=kling2.5_turbo_pro) · [Tarifs](/guides/pricing#price-kling2.5_turbo_pro)

## Ideogram 4.5 sur Runway Dev

Oct 12, 2026 · Models

Ideogram 4.5 (`ideogram_4_5`) est maintenant disponible sur Runway Dev. Générez des images avec une typographie lisible et une mise en page soignée à partir d’un prompt de 10 000 caractères au maximum, avec jusqu’à 5 images de référence et `outputCount` de 1 à 8. `ratio` est une taille `width:height` en 1K ou 2K (par exemple `1024:1024`, `2560:1440`, `1440:2880`), ou `auto` (par défaut) pour laisser le modèle choisir. Indiquez `preciseEdit: true` pour retoucher la première image de référence en conservant sa composition et ses dimensions, ou fournissez un `maskUri` en noir et blanc pour ne retoucher que les zones noires. `quality` vaut `very_low`, `low`, `medium` ou `high`, facturés 1, 4, 8 et 25 crédits par image, multipliés par `outputCount` ; la valeur par défaut est `medium` avec des images de référence et `high` sinon. Pour commencer, utilisez le point de terminaison [texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=ideogram_4_5) · [Tarifs](/guides/pricing#price-ideogram_4_5)

## Ideogram 4.0 sur Runway Dev

Oct 12, 2026 · Models

Ideogram 4.0 (`ideogram_4_0`) est maintenant disponible sur Runway Dev. Générez des images avec une typographie lisible à partir d’un prompt de 4 000 caractères au maximum, ou remixez une seule image de référence, avec `outputCount` de 1 à 4. `ratio` est l’une des neuf tailles `width:height` en 2K (`2048:2048` par défaut, plus `2560:1440`, `1440:2560`, `2304:1728`, `1728:2304`, `2496:1664`, `1664:2496`, `3072:1280`, `1280:3072`). `quality` vaut `low`, `medium` (par défaut) ou `high`, facturés 4, 7 et 11 crédits par image, multipliés par `outputCount`. Pour commencer, utilisez le point de terminaison [texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=ideogram_4_0) · [Tarifs](/guides/pricing#price-ideogram_4_0)

## FIBO 1.5 sur Runway Dev

Oct 8, 2026 · Models

FIBO 1.5 (`bria_fibo_1_5`) et FIBO Edit 1.5 (`bria_fibo_edit_1_5`) de Bria sont maintenant disponibles sur Runway Dev. Tous deux sont entraînés uniquement sur des données sous licence. FIBO 1.5 génère une image à partir d’un prompt de 10 000 caractères au maximum, avec une image de référence facultative. `ratio` est l’une des 18 tailles `width:height` pour neuf formats en 1 MP (par exemple `1024:1024`, `1024:576`) ou 4 MP (par exemple `2048:2048`, `2048:1152`). FIBO Edit 1.5 retouche 1 à 4 images de référence à partir d’une instruction de 10 000 caractères au maximum et rend en 1 MP. Omettez `ratio` (ou indiquez `auto`) pour garder le cadrage de la première image ; choisir une taille demande au moins 2 images. Les deux acceptent un `seed` facultatif, et `outputFormat` vaut `png` (par défaut) ou `jpeg`. FIBO 1.5 est facturé 5 crédits par image de 1 MP et 10 par image de 4 MP ; FIBO Edit 1.5 est facturé 5 crédits par image. Pour commencer, utilisez le point de terminaison [texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=bria_fibo_1_5) · [Tarifs](/guides/pricing#price-bria_fibo_1_5)

## Nano Banana 2.1 sur Runway Dev

Oct 6, 2026 · Models

Nano Banana 2.1 (`nano_banana_2.1`) est maintenant disponible sur Runway Dev. Générez des images à partir d’un prompt de 45 000 caractères au maximum, avec jusqu’à 14 images de référence (étiquettes facultatives, utilisables dans le prompt) et `outputCount` de 1 à 4. `ratio` est une taille `width:height` en 1K, 2K ou 4K, soit 42 tailles pour 14 formats (`1:1`, `2:3`, `3:2`, `3:4`, `4:3`, `4:5`, `5:4`, `9:16`, `16:9`, `21:9`, `1:4`, `4:1`, `1:8`, `8:1`). `thinkingLevel` vaut `minimal`, `medium` (par défaut) ou `high`. Facturé 4 crédits par image 1K, 6 en 2K et 12 en 4K, multiplié par `outputCount`. Pour commencer, utilisez le point de terminaison [texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=nano_banana_2.1) · [Tarifs](/guides/pricing#price-nano_banana_2.1)

## Grok Imagine Video 1.5 Lite sur Runway Dev

Oct 1, 2026 · Models

Grok Imagine Video 1.5 Lite (`grok_imagine_1_5_lite`) est maintenant disponible sur Runway Dev. Une version plus rapide et moins chère de Grok Imagine Video 1.5, pour générer des vidéos à partir d’un texte ou d’une image de départ. Texte vers vidéo prend `ratio` sous forme de tailles `width:height` en 480p, 720p et 1080p (par exemple `848:480`, `1280:720`, `1904:1072`). Image vers vidéo utilise une seule image `first` (`promptImage`) avec `ratio` réglé sur `auto_480p`, `auto_720p` ou `auto_1080p` ; le format de sortie suit l’image d’entrée. Le 1080p est rendu en 720p puis agrandi. Les durées vont de 1 à 15 secondes. Les références d’images et d’audio ne sont pas prises en charge : utilisez `grok_imagine_1_5` pour cela. Facturé 2 crédits par seconde en 480p, 3 en 720p et 14 en 1080p, plus 1 crédit pour l’image de départ en image vers vidéo. Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) et [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=grok_imagine_1_5_lite) · [Tarifs](/guides/pricing#price-grok_imagine_1_5_lite)

## Eleven v4 sur Runway Dev

Sep 30, 2026 · Models

Eleven v4 (`eleven_v4`) est maintenant disponible sur Runway Dev. Générez une parole expressive avec des balises audio comme `[laughs]`, `[whispers]` et `[pause]` dans le script. Les scripts peuvent atteindre 2 500 caractères, avec les mêmes voix prédéfinies de Runway qu’Eleven v3. Facturé 2,2 crédits pour 1 000 caractères jusqu’au 12 octobre 2026 (heure du Pacifique), puis 5 crédits pour 1 000 caractères, avec un minimum de 1 crédit. Pour commencer, utilisez le point de terminaison [synthèse vocale](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=eleven_v4) · [Tarifs](/guides/pricing#price-eleven_v4)

## Mode brouillon de Seedance 2.5

Sep 28, 2026 · Models

Seedance 2.5 (`seedance2_5`) prend maintenant en charge le mode brouillon. Indiquez `draft: true` en [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) ou [vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) pour un aperçu en 480p, facturé au tarif 480p. Quand cette tâche réussit, améliorez-la en 1080p en envoyant `draftTaskId` seul à texte vers vidéo. L’amélioration reprend le prompt, les références, la durée, la graine et le réglage audio de l’aperçu, et elle est facturée au tarif 1080p. Les aperçus peuvent être améliorés dans les 7 jours suivant leur création. Consultez [le mode brouillon de Seedance 2.5](/guides/models#seedance-25-draft-mode).

## Enhance Frame Rate sur Runway Dev

Sep 17, 2026 · Models

Enhance Frame Rate (`enhance_frame_rate`) est maintenant disponible sur Runway Dev. Convertissez une vidéo à une fréquence d’images cible de `24`, `25`, `30`, `48`, `50`, `60`, `120`, `23_98` (23,98 ips), `29_97` (29,97 ips) ou `59_94` (59,94 ips). Les entrées peuvent durer 300 secondes au maximum. Facturé 1 crédit pour 2 secondes. Pour commencer, utilisez [le point de terminaison agrandissement de vidéo](/api#tag/Start-generating/paths/~1v1~1video_upscale/post) avec `model: "enhance_frame_rate"`.

[Essayer dans le Playground](https://dev.runway.com/endpoints/video_upscale?modelId=enhance_frame_rate) · [Tarifs](/guides/pricing#price-enhance_frame_rate)

## Les séquences ACEScg de Ruby prennent maintenant la source comme référence

Sep 12, 2026 · Models

Les sorties `hdr_exr_acescg_sequence_1_3` et `hdr_exr_acescg_sequence_2_0` de [`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post) sont maintenant construites à partir de la prise source : elle est convertie en ACEScg par l’inverse de l’ACES SDR (Rec.709) Output Transform, et les détails des hautes lumières récupérés par Ruby sont ajoutés par-dessus. Lue avec la transformation d’entrée `ACES - ACEScg` standard, la vue ACES SDR reproduit la source et les vues ACES HDR rendent la même scène avec les hautes lumières récupérées. Auparavant, ces séquences étaient l’image HDR10 inversée par l’ACES 1000-nit Output Transform, ce qui correspondait à `hdr10` dans une vue HDR, mais éclaircissait les tons moyens et désaturait l’image dans toute vue SDR. Le fichier annexe `colorimetry.json` enregistre maintenant `construction: plate-referenced`. Les sorties ACEScg de Gen-4.5 ne changent pas.

## Prise en charge du canal alpha avec `/v1/video_to_hdr`

Sep 11, 2026 · Models

Ruby conserve maintenant le canal alpha d’une vidéo source avec [`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post). Les sources avec alpha (ProRes 4444, WebM avec alpha, codecs RGBA) sont détectées automatiquement ; aucun paramètre de requête n’est nécessaire. Les livraisons EXR (`hdr_exr_sequence`, `hdr_exr_acescg_sequence_1_3`, `hdr_exr_acescg_sequence_2_0`) écrivent l’alpha dans le canal `A`, et `hdr_prores` est livré en ProRes `4444` quelle que soit la valeur de `proresProfile`, car c’est le seul niveau avec un plan alpha. L’alpha est transmis sans modification et n’est pas prémultiplié. `hdr10` et `hlg` ne peuvent pas contenir d’alpha et livrent la vidéo sans lui. Les tarifs ne changent pas.

## GPT Image 2.5 sur Runway Dev

Sep 8, 2026 · Models

GPT Image 2.5 Flare (`gpt_image_2_5_flare`) et GPT Image 2.5 Sunburst (`gpt_image_2_5_sunburst`) d’OpenAI sont maintenant disponibles sur Runway Dev. Tous deux génèrent des images à partir d’un prompt de 32 000 caractères au maximum, acceptent jusqu’à 16 images de référence (étiquettes facultatives, utilisables dans le prompt), prennent en charge 30 valeurs de `width:height` en 1K, 2K et 4K ainsi qu’une résolution `auto`, et acceptent `outputCount` de 1 à 10. `quality` vaut `low`, `medium`, `high` (par défaut), `xhigh` ou `max`. Sunburst peut renvoyer des arrière-plans transparents avec `background: "transparent"` ; Flare ne prend en charge que `opaque` et `auto`. Facturé 1 à 76 crédits par image selon la qualité et la résolution, plus 1 crédit par image de référence pour chaque image générée. Pour commencer, utilisez le point de terminaison [texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=gpt_image_2_5_flare) · [Tarifs](/guides/pricing#price-gpt_image_2_5_flare)

## MiniMax H3 Max sur Runway Dev

Sep 3, 2026 · Models

MiniMax H3 Max (`h3_max`) est maintenant disponible sur Runway Dev. Générez des vidéos à partir d’un prompt texte ou d’une image de départ, avec une dernière image clé facultative. Les durées vont de 5 à 15 secondes en `480p` ou `768p`. Utilisez `promptExpansionMode` pour garder le prompt tel quel (`disabled`), appliquer une courte réécriture (`balanced`, par défaut) ou consacrer plus de temps à la réécriture (`quality`). Facturé 5 crédits par seconde en `480p` et 8 crédits par seconde en `768p`. Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) et [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=h3_max) · [Tarifs](/guides/pricing#price-h3_max)

## Mode retouche de Seedance 2.5

Sep 1, 2026 · Models

Seedance 2.5 (`seedance2_5`) prend maintenant en charge `mode: "edit"` en vidéo vers vidéo, ce qui modifie directement la vidéo d’entrée. Le mode retouche exige `promptText` et `duration: "auto"`, n’accepte pas `ratio` et garde le format de la vidéo d’entrée. Consultez [les modes vidéo vers vidéo de Seedance 2.5](/guides/models#seedance-25-video-to-video-modes). Pour commencer, utilisez le point de terminaison [vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

## Livraison en EXR ACEScg

Aug 31, 2026 · Models

Les sorties HDR peuvent maintenant être livrées en séquences OpenEXR ACEScg relatives à la scène, dans les variantes ACES 1.3 et ACES 2.0, avec `outputFormat: "hdr_exr_acescg_sequence_1_3"` ou `"hdr_exr_acescg_sequence_2_0"` selon la version de configuration de votre pipeline, sur [`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post) et sur les générations HDR de Gen-4.5. L’image livrée est inversée par l’ACES Output Transform correspondant (Rec.2100 PQ, 1000-nit) vers l’espace de travail ACEScg, si bien que les images s’insèrent directement dans les compositions configurées pour ACES : lisez-les avec la transformation d’entrée `ACES - ACEScg` standard et votre pipeline de visualisation ACES reproduit l’image livrée. Le contenu du zip est le même que pour `hdr_exr_sequence` (fichiers annexes de colorimétrie et de provenance, `audio.wav` quand la source a de l’audio), tout comme le tarif de 20 / 40 crédits par seconde des autres profils HDR.

## WAN 3.0 sur Runway Dev

Aug 26, 2026 · Models

WAN 3.0 (`wan3`) est maintenant disponible sur Runway Dev. Générez jusqu’à 30 secondes de vidéo avec audio natif à partir d’un prompt texte ou d’une image de départ. WAN 3.0 est conçu pour les plans guidés par des références : fournissez des images, de la vidéo ou de l’audio pour garder des personnages et un style cohérents, ou utilisez une première et une dernière image clé pour verrouiller le montage. Sortie en 480p, 720p ou 1080p. Facturé 5 crédits par seconde en 480p, 10 en 720p et 20 en 1080p. Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) et [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=wan3) · [Tarifs](/guides/pricing#price-wan3)

## Muse Image sur Runway Dev

Aug 26, 2026 · Models

Meta Muse Image (`muse_image`) est maintenant disponible sur Runway Dev. Générez des images à partir de texte, avec des images de référence facultatives ; quand vous en fournissez, le modèle les retouche et les combine comme le décrit le prompt. Accepte des prompts de 4 000 caractères au maximum, jusqu’à 10 images de référence, `outputCount` de 1 à 10, et huit valeurs de `width:height` plus `auto`. Facturé 1 crédit par image, multiplié par `outputCount`. Pour commencer, utilisez le point de terminaison [texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=muse_image) · [Tarifs](/guides/pricing#price-muse_image)

## SDR vers HDR dans l’API Runway

Aug 20, 2026 · Models

Ruby (`ruby`) est maintenant disponible via l’API Runway. Convertissez n’importe quelle vidéo SDR, importée ou générée par n’importe quel modèle, en véritable HDR, livré en HEVC 10 bits HDR10 (`outputFormat: "hdr10"`, par défaut) ou HLG (`"hlg"`) avec signalisation BT.2020 et métadonnées HDR10 mesurées, en mezzanine de montage ProRes `.mov` BT.2020 + PQ (`"hdr_prores"` ; niveau à choisir avec `proresProfile` : `422`, `422 HQ` ou `4444`, `422 HQ` par défaut), ou en `.zip` d’images OpenEXR à demi-précision portant le signal converti en lumière BT.2020 linéaire pour le compositing (`"hdr_exr_sequence"` ; le zip comprend des fichiers annexes de colorimétrie et de provenance, plus `audio.wav` quand la source a de l’audio). La conversion préserve les pixels et l’audio de la source : la luminosité est étendue dans la réserve HDR par un étalonnage limité qui préserve les couleurs, et rien n’est rendu à nouveau. Les entrées doivent être en SDR (les vidéos marquées HDR sont refusées), de 30 secondes au maximum et de moins de 4096 pixels par côté. Facturé 20 crédits par seconde, ou 40 crédits par seconde quand la source dépasse 4 mégapixels (environ 4K). Pour commencer, utilisez le point de terminaison [`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post).

## Formats de sortie HDR pour Gen-4.5 et Aleph 2.0

Aug 20, 2026 · Models

Texte vers vidéo et image vers vidéo avec Gen-4.5 peuvent maintenant livrer directement en HDR et dans des formats de postproduction via `outputFormat` : `hdr10` et `hlg` pour le HDR en streaming, `sdr_rec709_10bit` pour l’étalonnage SDR 10 bits, et, en qualité mastering, `hdr_pq_12bit_master` (12 bits sans perte), `hdr_prores` (ProRes 422 HQ), `hdr_png_sequence` (images 16 bits exactes au bit près) et `hdr_exr_sequence` (images OpenEXR à demi-précision en lumière BT.2020 linéaire, natives pour le compositing). Les sorties HDR sont de véritables rendus HDR, étalonnés en BT.2020 avec des métadonnées HDR10 mesurées, et non une conversion de tons appliquée après coup. Aleph 2.0 ajoute `sdr_rec709_10bit` pour une livraison SDR 10 bits ; pour livrer une retouche Aleph en HDR, enchaînez-la avec [`/v1/video_to_hdr`](/api#tag/Start-generating/paths/~1v1~1video_to_hdr/post). Ces formats sont activés progressivement selon les comptes. Les formats autres que mp4 ajoutent 5 crédits par seconde pour `prores` et `png_sequence`, ou 20 crédits par seconde pour les profils de 10 bits et plus (EXR compris), puis 40 crédits par seconde quand la sortie dépasse 4 mégapixels (environ 4K). Pour commencer, consultez [Générer une vidéo HDR](/guides/professional-outputs#generate-hdr-video).

## Seedance 2.5 en 1080p

Aug 15, 2026 · Models

Seedance 2.5 (`seedance2_5`) prend maintenant en charge la sortie 1080p pour texte vers vidéo, image vers vidéo et vidéo vers vidéo. Indiquez un `ratio` 1080p comme `1920:1080` (16:9) ou `1080:1920` (9:16). La 4K reste sur Seedance 2.0. Facturé 68 crédits par seconde de sortie et 34 crédits par seconde de vidéo d’entrée et de référence. Le minimum de 80 crédits ne change pas. Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) et [vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_5) · [Tarifs](/guides/pricing#price-seedance2_5-1080p)

## Grok Imagine Image 2 sur Runway Dev

Aug 11, 2026 · Models

Grok Imagine Image 2 (`grok_imagine_image_2`) est maintenant disponible sur Runway Dev. Générez des images à partir de texte avec des images de référence facultatives, un mode `edit` pour retoucher directement une image ou combiner des références, `quality` réglé sur `low` ou `medium` (`medium` par défaut), `outputCount` de 1 à 4, et des valeurs fixes de `width:height` en 1K et 2K, plus `auto_1k` et `auto_2k`. Jusqu’à 3 images de référence. Facturé 4 à 8 crédits par image selon la qualité et la résolution, plus 1 crédit par image de référence, compté une fois par requête (et non par sortie). Pour commencer, utilisez le point de terminaison [texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=grok_imagine_image_2) · [Tarifs](/guides/pricing#price-grok_imagine_image_2)

## Grok Imagine Video 1.5 sur Runway Dev

Aug 7, 2026 · Models

Grok Imagine Video 1.5 (`grok_imagine_1_5`) est maintenant disponible sur Runway Dev. Générez des vidéos à partir d’un texte ou d’une image de départ, avec en option l’audio natif, des images de référence utilisables dans le prompt et des références audio. Texte vers vidéo prend en charge les valeurs de `ratio` `1:1`, `16:9`, `9:16`, `4:3`, `3:4`, `3:2` et `2:3`, avec `resolution` réglé sur `480p`, `720p` ou `1080p` (`480p` par défaut). Les durées vont de 1 à 15 secondes. Jusqu’à 7 images et 3 audios de référence (de 3 à 15 secondes chacun) ; les références audio exigent au moins une image de référence, et les requêtes avec images de référence sont limitées au 720p. Image vers vidéo utilise une seule image `first` (`promptImage`) ; le format de sortie suit l’image d’entrée. Facturé 10 crédits par seconde en 480p, 16 en 720p et 29 en 1080p, plus 1 crédit par image ou audio de référence (image de départ d’image vers vidéo comprise). Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) et [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=grok_imagine_1_5) · [Tarifs](/guides/pricing#price-grok_imagine_1_5)

## Seedance 2.5 sur Runway Dev

Aug 7, 2026 · Models

Seedance 2.5 (`seedance2_5`) est maintenant disponible sur Runway Dev. Générez des vidéos cinématographiques à partir de texte, d’images ou de vidéo, avec audio généré en option, davantage de références et des durées de 4 à 30 secondes en 480p ou 720p. Texte vers vidéo peut fonctionner avec des références seules (omettez `promptText` quand vous fournissez au moins une image, une vidéo ou un audio de référence). Vidéo vers vidéo accepte `mode: "reference"` (par défaut) ou `mode: "extend"` ; la prolongation exige `promptText` et suit le format de l’entrée, donc `ratio` ne peut pas être indiqué. Limites des références : jusqu’à 30 images, 10 vidéos et 10 clips audio (la durée cumulée des vidéos et de l’audio de référence doit rester inférieure à 30 secondes ; vidéo vers vidéo réserve un emplacement vidéo à `promptVideo`). Les vidéos d’entrée doivent être au moins en 480p. En 480p, les formats `864:496` et `496:864` livrent une sortie standard 854×480 / 480×854 plutôt que le nombre exact de pixels. Facturé 30 crédits par seconde de sortie en 720p et 20 en 480p, plus 15 (720p) ou 10 (480p) crédits par seconde de vidéo d’entrée et de référence ; les images et l’audio de référence sont gratuits. Minimum de 80 crédits par génération. Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) et [vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_5) · [Tarifs](/guides/pricing#price-seedance2_5)

## Hailuo 3.0 sur Runway Dev

Aug 5, 2026 · Models

Hailuo 3.0 (`hailuo3`) est maintenant disponible sur Runway Dev. Générez des vidéos à partir de texte, d’images ou de vidéo, avec contrôle par images clés, images de référence, vidéos de référence et audio de référence. Hailuo 3.0 prend en charge les modes texte vers vidéo, image vers vidéo et vidéo vers vidéo, avec des durées de 5 à 15 secondes et une sortie en `768P` ou `2K`. Facturé 10 crédits par seconde en `768P` et 15 crédits par seconde en `2K`, plus 2 crédits par image de référence ; la vidéo de référence est facturée au même tarif par seconde que la sortie (15 secondes au maximum). Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) et [vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=hailuo3) · [Tarifs](/guides/pricing#price-hailuo3)

## Retrait de Gen-3 Alpha Turbo et de Gen-4 Aleph

Jul 30, 2026 · Models

Gen-3 Alpha Turbo (`gen3a_turbo`) et Gen-4 Aleph (`gen4_aleph`) ne sont plus disponibles sur Runway Dev. Les requêtes qui utilisent ces identifiants de modèle échoueront. Passez de Gen-3 Alpha Turbo à Gen-4.5 (meilleure qualité) ou Gen-4 Turbo (le plus rapide), et de Gen-4 Aleph à Aleph 2.0 (`aleph2`). Consultez [les modèles disponibles](/guides/models) et [les tarifs](/guides/pricing) pour les options actuelles.

## Eleven v3 sur Runway Dev

Jul 30, 2026 · Models

Eleven v3 (`eleven_v3`) est maintenant disponible sur Runway Dev. Générez une parole expressive avec des balises audio comme `[laughs]` et `[whispers]` dans le script. Les voix prédéfinies de Runway sont les mêmes que pour Multilingual v2. Facturé 1 crédit pour 50 caractères, avec un minimum de 1 crédit. Pour commencer, utilisez le point de terminaison [synthèse vocale](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=eleven_v3) · [Tarifs](/guides/pricing#price-eleven_v3)

## Rapports des espaces de travail de l’organisation

Jul 28, 2026 · Features

Les organisations avec une offre Enterprise peuvent maintenant exporter l’utilisation des crédits par génération et l’historique du journal d’audit pour les espaces de travail de l’application web Runway liés à leur projet API. `/v1/organization/webapp/usage` renvoie une ligne par génération avec les crédits qu’elle a coûtés, et `/v1/organization/webapp/audit_logs` renvoie des entrées d’audit filtrables par `actions`, `actorEmails` et `workspaceIds`, avec un point de terminaison associé pour le détail complet d’un événement. Pour commencer, consultez le [guide des rapports de l’espace de travail](/usage/workspace-reporting) et la [référence de l’API Organization](/api#tag/Organization).

## Model Router

Jul 23, 2026 · Features

Model Router est maintenant disponible sur Runway Dev. Créez et enregistrez une fois une configuration de routage, puis désignez-la par `configId` pour diriger vos générations de vidéo, d’image et d’audio vers le meilleur modèle pour votre usage. Le routeur retient les modèles compatibles et en choisit un selon votre préférence d’optimisation (coût, latence ou qualité) : vous n’avez jamais à nommer un modèle. Configurez des listes de modèles autorisés et exclus et des plafonds de crédits facultatifs par type de média (`video`, `image`, `audio`), et prévisualisez les décisions de routage avec `dryRun` avant de générer. Pour commencer, consultez [Model Routers](/model-routers) et la [référence de l’API Model Router](/api#tag/Model-Router).

## Prompt négatif pour Veo

Jul 10, 2026 · Models

Le champ facultatif `negativePrompt` est maintenant disponible pour les requêtes texte vers vidéo et image vers vidéo de `veo3`, `veo3.1` et `veo3.1_fast`. Fournissez un texte qui décrit ce qui ne doit pas apparaître dans la sortie (1 000 caractères au maximum). Omettez le champ pour utiliser le prompt négatif par défaut de Runway. Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) et [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post).

## Seedream 5.0 Lite sur Runway Dev

Jul 10, 2026 · Models

Seedream 5.0 Lite (`seedream5_lite`) est maintenant disponible sur Runway Dev. Générez des images à partir de texte, avec des images de référence facultatives pour fusionner plusieurs images et retoucher de façon interactive. Accepte des prompts de 4 000 caractères au maximum, jusqu’à 14 images de référence, `outputCount` de 1 à 4, `outputFormat` en option (`png` ou `jpeg`, `png` par défaut), et 16 valeurs de `ratio` en 2K et 3K pour huit formats (`1:1`, `4:3`, `3:4`, `16:9`, `9:16`, `3:2`, `2:3`, `21:9`). Facturé 4 crédits par image quelle que soit la résolution, multiplié par `outputCount`. Pour commencer, utilisez le point de terminaison [texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_lite) · [Tarifs](/guides/pricing#price-seedream5_lite)

## Seedream 5.0 Pro sur Runway Dev

Jul 8, 2026 · Models

Seedream 5.0 Pro (`seedream5_pro`) est maintenant disponible sur Runway Dev. Générez des images à partir de texte, avec des images de référence facultatives pour fusionner plusieurs images et retoucher de façon interactive. Accepte des prompts de 4 000 caractères au maximum, jusqu’à 10 images de référence, `outputCount` de 1 à 4, `outputFormat` en option (`png` ou `jpeg`, `png` par défaut), et 14 valeurs fixes de `ratio` en 1K et 2K pour sept formats (`1:1`, `4:3`, `3:4`, `16:9`, `9:16`, `3:2`, `2:3`), plus `auto_1k` et `auto_2k` pour laisser le modèle choisir le format à une résolution donnée. Facturé 5 crédits par image 1K et 9 crédits par image 2K, multiplié par `outputCount`. Pour commencer, utilisez le point de terminaison [texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=seedream5_pro) · [Tarifs](/guides/pricing#price-seedream5_pro)

## Gemini Omni Flash sur Runway Dev

Jul 1, 2026 · Models

Gemini Omni Flash (`gemini_omni_flash`) est maintenant disponible sur Runway Dev. Générez des vidéos à partir d’un texte, d’une première image ou d’une vidéo existante, avec une sortie en 720p et de l’audio généré en option. Texte vers vidéo et image vers vidéo prennent en charge des durées de 3 à 10 secondes (5 par défaut) en paysage `1280:720` ou en portrait `720:1280`. Vidéo vers vidéo retouche une vidéo d’entrée de 10 secondes au maximum ; la sortie suit la durée et l’orientation de l’entrée, et jusqu’à 5 images de référence peuvent guider la retouche. Texte vers vidéo et image vers vidéo sont facturés 10 crédits par seconde (plus 1 crédit pour la première image en image vers vidéo), et vidéo vers vidéo 11 crédits par seconde de vidéo d’entrée plus 1 crédit par image de référence. Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) et [vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=gemini_omni_flash) · [Tarifs](/guides/pricing#price-gemini_omni_flash)

## Seed Audio 1.0 sur Runway Dev

Jun 30, 2026 · Models

Seed Audio 1.0 (`seed_audio`) est maintenant disponible sur Runway Dev. Générez de la parole et des effets sonores à partir de texte, avec des références audio facultatives de 30 secondes au maximum pour guider le résultat. Seed Audio 1.0 génère jusqu’à 120 secondes d’audio, aux formats WAV, MP3 et Ogg Opus. Facturé 0,25 crédit par seconde, avec un minimum de 5 crédits par génération. Pour commencer, utilisez les points de terminaison [synthèse vocale](/api#tag/Start-generating/paths/~1v1~1text_to_speech/post) et [effet sonore](/api#tag/Start-generating/paths/~1v1~1sound_effect/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_speech?modelId=seed_audio) · [Tarifs](/guides/pricing#price-seed_audio)

## Seedance 2.0 Mini sur Runway Dev

Jun 26, 2026 · Models

Seedance 2.0 Mini (`seedance2_mini`) est maintenant disponible sur Runway Dev. Générez des vidéos à partir de texte, d’images ou de vidéo, avec contrôle par images clés, images de référence, vidéos de référence et audio généré. Seedance 2.0 Mini prend en charge les modes image vers vidéo, texte vers vidéo et vidéo vers vidéo, avec des durées de 4 à 15 secondes et une sortie en 480p ou 720p. Seedance 2.0 Mini est facturé 16 crédits par seconde, avec un minimum de 64 crédits par génération. Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) et [vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_mini) · [Tarifs](/guides/pricing#price-seedance2_mini)

## Recette Ad Localization

Jun 25, 2026 · Features

La recette Ad Localization (`ad_localization`) est maintenant disponible sur Runway Dev. Localisez une image publicitaire existante dans une langue cible en préservant sa création visuelle et sa mise en page. Facturé 21 crédits par image localisée. Pour commencer, consultez le guide de la [recette Ad Localization](/recipes/ad-localization) et la [référence de l’API](/api#tag/Recipes/paths/~1v1~1recipes~1ad_localization/post).

## Prise en charge de la 4K pour Seedance 2.0

Jun 24, 2026 · Models

Seedance 2.0 (`seedance2`) prend maintenant en charge la sortie 4K. Six nouvelles valeurs 4K de `ratio` sont disponibles pour les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) et [vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post) : `3840:1646` (21:9), `3840:2160` (16:9), `3840:2880` (4:3), `3840:3840` (1:1), `2880:3840` (3:4) et `2160:3840` (9:16). Elles s’ajoutent aux options 480p, 720p et 1080p existantes, et le `ratio` par défaut reste `1280:720`. Les générations en 4K sont facturées 150 crédits par seconde.

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2) · [Tarifs](/guides/pricing#price-seedance2-4k)

## Magnific Video Upscaler

Jun 11, 2026 · Models

Magnific Video Upscaler (`magnific_video_upscaler_creative`) est maintenant disponible sur Runway Dev. Agrandissez des vidéos d’entrée de 30 secondes au maximum vers une résolution de sortie `720p`, `1k`, `2k` (par défaut) ou `4k`, avec des réglages facultatifs pour la créativité, la netteté, le grain intelligent, le style et la fréquence d’images. Réglez toujours `model` sur `magnific_video_upscaler_creative` avec [le point de terminaison agrandissement de vidéo](/api#tag/Start-generating/paths/~1v1~1video_upscale/post). La facturation se fait par image de sortie : consultez [les tarifs de l’agrandissement de vidéo](/guides/pricing#video-upscale-pricing).

## Seedance 2.0 Fast sur Runway Dev

Jun 5, 2026 · Models

Seedance 2.0 Fast (`seedance2_fast`) est maintenant disponible sur Runway Dev. Générez des vidéos plus vite à partir de texte, d’images ou de vidéo, avec contrôle par images clés, images de référence, vidéos de référence et audio généré. Seedance 2.0 Fast prend en charge les modes image vers vidéo, texte vers vidéo et vidéo vers vidéo, avec des durées de 4 à 15 secondes et une sortie en 480p ou 720p. Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post), [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post) et [vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2_fast) · [Tarifs](/guides/pricing#price-seedance2_fast)

## Aleph 2.0 sur Runway Dev

Jun 2, 2026 · Models

Aleph 2.0 est maintenant disponible sur Runway Dev. Retouchez des vidéos existantes avec des prompts texte et des images clés facultatives placées à des moments précis. Aleph 2.0 prend en charge des vidéos d’entrée de 2 à 30 secondes, jusqu’à 5 images clés et des réglages facultatifs de modération du contenu. Utilisez l’identifiant de modèle `aleph2` avec [le point de terminaison vidéo vers vidéo](/api#tag/Start-generating/paths/~1v1~1video_to_video/post). L’identifiant `aleph2_alpha` reste disponible comme alias obsolète.

[Essayer dans le Playground](https://dev.runway.com/endpoints/video_to_video?modelId=aleph2) · [Tarifs](/guides/pricing#price-aleph2)

## HappyHorse 1.0

May 29, 2026 · Models

HappyHorse 1.0 (`happyhorse_1_0`) est maintenant disponible sur Runway Dev. Générez des vidéos à partir de texte ou d’une première image, avec des durées de 3 à 15 secondes. Texte vers vidéo prend en charge 10 dimensions de sortie en 720p et 1080p. Image vers vidéo garde le format de votre image et accepte un prompt de mouvement facultatif. Pour commencer, utilisez les points de terminaison [texte vers vidéo](/api#tag/Start-generating/paths/~1v1~1text_to_video/post) et [image vers vidéo](/api#tag/Start-generating/paths/~1v1~1image_to_video/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=happyhorse_1_0) · [Tarifs](/guides/pricing#price-happyhorse_1_0)

## Seedance 2.0 sur Runway Dev

May 28, 2026 · Models

Seedance 2.0 est maintenant disponible sur Runway Dev. Générez des vidéos de haute qualité à partir de texte, d’images ou de vidéo, avec contrôle par images clés, images de référence, vidéos de référence et audio généré. Seedance 2.0 prend en charge les modes image vers vidéo, texte vers vidéo et vidéo vers vidéo, avec des durées de 4 à 15 secondes.

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_video?modelId=seedance2) · [Tarifs](/guides/pricing#price-seedance2)

## Gemini 3 Pro Image (Nano Banana Pro)

Apr 30, 2026 · Models

Gemini 3 Pro Image, aussi appelé Nano Banana Pro (`gemini_image3_pro`), est maintenant disponible sur Runway Dev. Générez des images avec des prompts de 5 500 caractères au maximum et jusqu’à 14 images de référence, en résolution 1K, 2K ou 4K et dans 10 formats. Pour commencer, utilisez le point de terminaison [texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=gemini_image3_pro) · [Tarifs](/guides/pricing#price-gemini_image3_pro)

## GPT Image 2

Apr 23, 2026 · Models

GPT Image 2 (`gpt_image_2`) d’OpenAI est maintenant disponible sur Runway Dev. Il prend en charge jusqu’à 16 images de référence (étiquettes facultatives, utilisables dans le prompt), 30 valeurs de `width:height` en 1K, 2K et 4K ainsi qu’une résolution `auto`, et des tarifs échelonnés selon la résolution et la qualité. Contrairement à `gpt_image_1`, les arrière-plans transparents ne sont pas pris en charge. Pour commencer, utilisez le point de terminaison [texte vers image](/api#tag/Start-generating/paths/~1v1~1text_to_image/post).

[Essayer dans le Playground](https://dev.runway.com/endpoints/text_to_image?modelId=gpt_image_2) · [Tarifs](/guides/pricing#price-gpt_image_2)

## Gen-4.5 sur Runway Dev

Feb 10, 2026 · Models

Gen-4.5 est maintenant disponible sur Runway Dev. Générez des vidéos de haute qualité à partir de texte seul ou d’images, avec une qualité et un contrôle améliorés. Gen-4.5 prend en charge les modes texte vers vidéo et image vers vidéo, avec des durées de 2 à 10 secondes. Pour en savoir plus, consultez [l’annonce de Gen-4.5](https://runwayml.com/research/introducing-runway-gen-4.5).

## Nettoyage audio ElevenLabs

Oct 16, 2025 · Models

Voice Isolation d’ElevenLabs est disponible directement sur Runway Dev. Supprimez le bruit de fond de n’importe quel enregistrement et isolez une parole nette et claire. Conçu pour le cinéma, les podcasts et les interviews.

## Doublage vocal ElevenLabs

Oct 16, 2025 · Models

Dubbing d’ElevenLabs est disponible directement sur Runway Dev. Traduisez vos contenus en 29 langues avec une parole générée par IA qui conserve les caractéristiques vocales et le ton émotionnel de la personne qui parle.

## Google Veo 3.1

Oct 15, 2025 · Models

Texte vers image et image vers vidéo avec Google Veo 3.1 sont maintenant disponibles sur Runway Dev. Générez avec encore plus de fidélité et de contrôle grâce à la prise en charge de la première et de la dernière image clé, à la nouvelle fonctionnalité Référence vers vidéo et aux sorties en 1080p complet. Pour en savoir plus, suivez le lien ci-dessous.

## Texte vers effets sonores ElevenLabs

Oct 8, 2025 · Models

Des durées de génération flexibles pour les modèles vidéo de Runway sont maintenant disponibles sur Runway Dev. Choisissez n’importe quelle durée de 2 à 10 secondes avec Gen-4 Turbo. Payez uniquement ce que vous générez.

## Durée de génération flexible

Oct 8, 2025 · Models

Des durées de génération flexibles pour les modèles vidéo de Runway sont maintenant disponibles sur Runway Dev. Choisissez n’importe quelle durée de 2 à 10 secondes avec Gen-4 Turbo. Payez uniquement ce que vous générez.

## Synthèse vocale

Sep 25, 2025 · Models

Dès aujourd’hui, la synthèse vocale Multilingual v2 d’ElevenLabs est disponible directement sur Runway Dev. Générez une parole naturelle et sensible aux émotions dans 29 langues, tout en gardant une qualité et une personnalité de voix constantes.

## Playground de l’API

Sep 24, 2025 · Features

Nous lançons aujourd’hui le Playground de Runway Dev, un nouvel environnement interactif qui permet aux développeurs de tester et de perfectionner leurs intégrations avant de passer en production. Développez en confiance et livrez plus vite. Le Playground de Runway Dev offre un environnement de test complet avec tous nos derniers modèles.

## Modèles tiers

Sep 23, 2025 · Models

Une sélection de modèles tiers est maintenant disponible sur Runway Dev. Tous sont conçus pour rendre vos processus créatifs encore plus robustes et contrôlables dans Runway. Pour commencer : Google Veo3 et Nano Banana (gemini_2.5_flash).

## Lancement de Gen-4 Image Turbo sur Runway Dev

Aug 19, 2025 · Models

Voici notre modèle d’image le plus rapide. Générez avec des images de référence en 10 secondes ou moins. Gen-4 Image Turbo coûte 2,5 à 4 fois moins que la version non turbo et atteint un score de qualité Dreambench++ de 93,3 % par rapport aux générations standard de Gen-4 Image.

## Aleph sur Runway Dev

Aug 1, 2025 · Models

[Aleph](https://runwayml.com/research/introducing-runway-aleph) est maintenant disponible sur Runway Dev : intégrez directement une toute nouvelle façon de retoucher, transformer et générer des vidéos dans vos applications, produits, plateformes et sites web.

## Act-Two sur Runway Dev

Jul 21, 2025 · Models

Act-Two est maintenant disponible sur Runway Dev : intégrez directement notre capture de mouvement la plus avancée dans vos applications, produits, plateformes et sites web.

## Serveur MCP de Runway

Jun 13, 2025 · Features

Notre [serveur MCP](https://github.com/runwayml/runway-api-mcp-server) est maintenant disponible sur GitHub. Vous pouvez désormais connecter Claude, ou tout assistant compatible MCP, directement aux capacités de génération de Runway, et créer des agents IA qui génèrent des vidéos, des images et plus encore dans des processus automatisés.

## Lancement de Gen-4 Image sur Runway Dev

May 16, 2025 · Models

Gen-4 Image est maintenant disponible sur Runway Dev : tout le monde peut intégrer ses puissantes capacités de génération multimodale directement dans ses applications, produits, plateformes et sites web.
