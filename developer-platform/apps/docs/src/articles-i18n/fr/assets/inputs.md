---
title: Paramètres d’entrée de l’API
summary: Découvrez les paramètres d’entrée de Runway Dev : comment mettre en forme les images, les vidéos, les prompts textuels et les autres entrées de vos requêtes de génération par IA.
type: reference
updated: 2026-12-30
related:
  - /assets/uploads: Envoyer un fichier qui dépasse ces limites
  - /errors/troubleshooting: Corriger un fichier refusé
  - /guides/choose-a-model: Trouver les entrées acceptées par chaque modèle
---

Lorsque vous lancez des tâches sur Runway Dev, vous devez souvent fournir des ressources comme des images. Certaines restrictions s’appliquent.

Les ressources peuvent être fournies sous forme d’URL ou de data URI.

## Limites de taille {#size-limits}

Les limites de taille des entrées diffèrent selon qu’elles sont fournies par une URL ou par une data URI dans le corps JSON de la requête.

| Type d’entrée | Taille maximale par URL | Taille maximale par data URI | Téléversements éphémères |
| - | - | - | - |
| Image | 16 Mo | 5 Mo | 200 Mo |
| Vidéo | 32 Mo | 5 Mo | 200 Mo |
| Audio | 32 Mo | 5 Mo | 200 Mo |

## Entrées par URL {#inputs-using-urls}

Dans tous les cas, les URL doivent respecter quelques exigences minimales :

1. Toutes les URL doivent utiliser HTTPS.
2. Le nom d’hôte des URL doit être un nom de domaine, et non une adresse IP.
3. Le serveur doit répondre avec des en-têtes `Content-Type` et `Content-Length` valides.
4. Les redirections ne sont pas suivies. Si l’URL renvoie un code de réponse 3XX, la requête est considérée comme échouée.
5. Une URL ne doit pas dépasser `2048` caractères.

De plus, le serveur qui répond à la requête doit prendre en charge les requêtes HTTP `HEAD`.

### Valeurs de `Content-Type` {#content-type-values}

Lorsque vous indiquez une URL, l’en-tête de réponse `Content-Type` doit être renvoyé et correspondre au type de média de votre ressource. Les extensions de fichier dans les URL ne sont pas prises en compte. Les `Content-Type` acceptés pour chaque type de ressource sont [indiqués ci-dessous](#type-specific-requirements).

Notez que `application/octet-stream` et les autres valeurs génériques ne sont explicitement pas acceptées.

### Agent utilisateur {#user-agent}

Runway utilise un en-tête `User-Agent` qui commence par `RunwayML API/` pour ses requêtes vers votre serveur. Si vous utilisez un outil anti-scraping ou un WAF, veillez à autoriser ce préfixe.

## Entrées par data URI (encodées en base64) {#inputs-using-data-uris-base64-encoded}

Une [data URI](https://en.wikipedia.org/wiki/Data_URI_scheme) vous permet de transmettre des ressources encodées en base64 dans la requête à notre API, au lieu de passer l’URL d’une ressource hébergée sur un autre serveur. Cela peut simplifier votre intégration en supprimant une étape de téléversement, mais la taille maximale des ressources est plus faible.

Sauf indication contraire, les data URI sont acceptées dans tous les champs qui acceptent une URL.

* Un [type de contenu](https://en.wikipedia.org/wiki/Media_type) approprié doit être indiqué dans la data URI. Par exemple, celle d’un JPEG doit commencer par quelque chose comme `data:image/jpg;base64,`.
* Les data URI doivent utiliser l’extension base64. Le format attendu est `data:content/type;base64,`.
* La taille maximale indiquée ci-dessus s’applique à la **data URI encodée**. L’encodage en base64 augmente la taille d’environ 33 % : pour respecter la **limite de 5 Mo**, le fichier binaire d’une image doit faire **3,3 Mo** ou moins.

Les data URI qui ne respectent pas ces règles peuvent être rejetées avec une erreur 400 Bad Request.

## Entrées par téléversement éphémère {#inputs-using-ephemeral-uploads}

Consultez [notre documentation sur les téléversements éphémères](/assets/uploads) pour en savoir plus.

## Choisir entre URL, data URI et téléversements éphémères {#considerations-of-urls-data-uris-and-ephemeral-uploads}

Si votre ressource n’est pas déjà dans un stockage objet, l’envoyer sous forme de data URI peut vous éviter une étape. La taille maximale des data URI peut toutefois être trop faible pour certaines ressources. Si vous n’êtes pas certain que toutes vos ressources respectent la limite avant encodage, téléversez-les plutôt dans un stockage objet.

Envoyer une requête avec des data URI plutôt que des URL modifie les performances de votre intégration. Les data URI font partie de la charge utile, ce qui allonge l’envoi de vos requêtes HTTP : toutes les données doivent être transmises en série à nos serveurs. Comme le corps JSON doit être traité avant d’en extraire les ressources, la latence de nos réponses peut augmenter.

Les URL, en revanche, peuvent être traitées immédiatement et en parallèle. Le délai entre l’envoi de la requête HTTP et le début du traitement est donc probablement bien plus court. La latence entre nos serveurs et celui qui héberge vos ressources peut toutefois allonger la durée totale. Un CDN ou un service de stockage objet aide à limiter ce coût.

Les [téléversements éphémères](/assets/uploads) de Runway offrent les avantages du stockage objet (comme les URL) sans avoir à mettre en place votre propre infrastructure. Les ressources sont envoyées de votre serveur vers le stockage objet de Runway, qui renvoie une URI `runway://` utilisable partout où une URL HTTPS l’est. Attention : ces URI ne sont valables que 24 heures après leur création. Notez aussi que les téléversements éphémères sont soumis à une limite de débit et que la taille minimale d’un fichier est de 512 octets (0,5 Ko).

## Exigences propres à chaque type {#type-specific-requirements}

### Images {#images}

Pour les champs qui acceptent des images, la ressource doit utiliser l’un des encodages suivants, avec l’en-tête `Content-Type` correspondant :

| Codec | En-tête `Content-Type` |
| - | - |
| JPEG | `image/jpg` ou `image/jpeg` |
| PNG | `image/png` |
| WebP | `image/webp` |

Les images GIF ne sont pas acceptées.

#### Images de référence de Muse Video 2 {#muse-video-2-reference-images}

Muse Video 2 accepte jusqu’à 20 `references` d’images. Chaque côté doit mesurer entre 32 et 5 000 pixels. Consultez [Entrées de référence de Muse Video 2](#muse-video-2-reference-inputs) pour les limites applicables aux vidéos et à l’audio.

### Vidéos {#videos}

Pour les champs qui acceptent des vidéos, la ressource doit utiliser l’un des codecs suivants, avec l’en-tête `Content-Type` correspondant :

| Format de conteneur | Extension de fichier usuelle | Type de contenu attendu | Codecs pris en charge |
| - | - | - | - |
| MP4 | `.mp4` | `video/mp4` | H.264, H.265/HEVC, AV1 |
| QuickTime | `.mov` | `video/quicktime` | H.264, H.265/HEVC, Apple ProRes (422 Proxy, 422 LT, 422, 422 HQ, 4444, 4444 XQ) |
| Matroska | `.mkv` | `video/x-matroska` | H.264, H.265/HEVC, VP8, VP9, AV1 |
| WebM | `.webm` | `video/webm` | VP8, VP9, AV1 |
| 3GPP | `.3gp` | `video/3gpp` | H.264 |
| Ogg | `.ogv` | `video/ogg` | Theora |

Les formats suivants sont acceptés mais déconseillés pour des raisons de qualité, de performances, de compatibilité et de taille de fichier :

| Format de conteneur | Extension de fichier usuelle | Type de contenu attendu | Codecs pris en charge |
| - | - | - | - |
| QuickTime | `.mov` | `video/quicktime` | MJPEG |
| Matroska | `.mkv` | `video/x-matroska` | MPEG2 (H.262) |
| AVI | `.avi` | `video/x-msvideo` | H.264, MJPEG, MSMPEG4v3 |
| Flash Video | `.flv` | `video/x-flv` | FLV1, H.264 |
| MPEG | `.mpg`, `.mpeg` | `video/mpeg` | MPEG2 (H.262) |

Notez que l’API ne tient pas compte de l’extension de fichier. Cette valeur n’est donnée qu’à titre indicatif.

* **H.264 / AVC** - Le codec moderne le plus largement pris en charge
* **H.265 / HEVC** - Successeur à haute efficacité du H.264
* **AV1** - Codec moderne libre de redevances
* **VP8 / VP9** - Codecs de Google, surtout pour WebM
* **Apple ProRes** - Codec de montage professionnel (422 Proxy, 422 LT, 422, 422 HQ, 4444, 4444 XQ)
* **MPEG2 (H.262)** - Ancien codec pour les DVD et la télédiffusion (déconseillé)
* **MJPEG** - Motion JPEG, compression image par image (déconseillé)
* **Theora** - Codec ouvert pour les conteneurs Ogg
* **FLV1** - Ancien codec Flash Video (déconseillé)
* **MSMPEG4v3** - Ancien codec Microsoft (déconseillé)

> [!NOTE] Ruby
> Sur `POST /v1/video_to_hdr`, Ruby (`ruby`) n’accepte que les sources SDR. Les vidéos dont les flux sont marqués HDR (fonction de transfert PQ ou HLG, ou primaires BT.2020) sont rejetées. Les sources avec canal alpha (ProRes 4444, WebM avec alpha) le conservent dans les livrables `hdr_prores` et EXR ; `hdr10` et `hlg` ne peuvent pas contenir d’alpha.

#### Entrées de référence de Muse Video 2 {#muse-video-2-reference-inputs}

Sur `POST /v1/text_to_video`, Muse Video 2 (`muse_video_2`) accepte jusqu’à 5 `referenceVideos`. Chaque objet doit inclure `"type": "video"` et une `uri`. Chaque extrait doit durer au moins 4 secondes, et l’ensemble des vidéos de référence au plus 30 secondes. L’API les redimensionne et les recadre au format de sortie demandé.

Citez les vidéos dans `promptText` avec `@Video1`, `@Video2`, etc., selon leur ordre dans le tableau. Les vidéos de référence suivent les [formats vidéo](#videos) et les [limites de taille](#size-limits) communs. Elles peuvent être combinées avec des `references` d’images et de l’[audio de référence](#muse-video-2-reference-audio). Consultez [Muse Video 2](/models/muse_video_2#muse-video-2-references) pour les champs de la requête et les formats de sortie.

### Audio {#audio}

Pour les champs qui acceptent de l’audio, la ressource doit utiliser l’un des codecs suivants, avec l’en-tête `Content-Type` correspondant :

| Format de conteneur | Extension de fichier usuelle | Type de contenu | Codecs pris en charge |
| - | - | - | - |
| MP3 | `.mp3` | `audio/mpeg`, `audio/mp3` | MP3 (MPEG-1/2 Layer 3) |
| WAV | `.wav` | `audio/wav`, `audio/wave`, `audio/x-wav` | PCM (non compressé) |
| FLAC | `.flac` | `audio/flac`, `audio/x-flac` | FLAC (sans perte) |
| M4A | `.m4a` | `audio/mp4`, `audio/x-m4a` | AAC, ALAC |
| AAC | `.aac` | `audio/aac`, `audio/x-aac` | AAC (brut) |

* **MP3 (MPEG-1/2 Layer 3)** - Compatibilité universelle, compression avec perte
* **AAC (Advanced Audio Coding)** - Codec moderne avec perte, de meilleure qualité que le MP3 à débit égal
* **FLAC (Free Lossless Audio Codec)** - Compression sans perte, prisée pour l’archivage
* **PCM (Pulse Code Modulation)** - Audio non compressé, généralement dans un conteneur WAV
* **ALAC (Apple Lossless Audio Codec)** - Codec sans perte d’Apple, généralement dans un conteneur M4A

#### Audio de référence de Muse Video 2 {#muse-video-2-reference-audio}

Muse Video 2 accepte jusqu’à 5 extraits MP3 ou WAV dans `referenceAudio`. Chaque objet doit inclure `"type": "audio"` et une `uri`. Citez les extraits dans `promptText` avec `@Audio1`, `@Audio2`, etc., selon leur ordre dans le tableau. Les [limites de taille](#size-limits) communes s’appliquent. La limite cumulée de 30 secondes des vidéos de référence ne concerne pas l’audio.

## Formats d’image et recadrage automatique des entrées {#aspect-ratios-and-auto-cropping-of-inputs}

### Vidéos en entrée {#video-inputs}

Avec les modèles vidéo, tenez compte des valeurs acceptées pour le paramètre `ratio`, qui définit les dimensions des fichiers de sortie.

Exemples :

* **Gen-4.5 en texte vers vidéo** ne prend en charge que les sorties paysage `1280:720` et portrait `720:1280`.

* **Gen-4.5 en image vers vidéo** prend en charge les sorties paysage `1280:720` `1584:672` `1104:832`, portrait `720:1280` `832:1104` `672:1584` et carrée `960:960`.

* **Gen-4 Turbo** et **Act-Two** prennent en charge les sorties paysage `1280:720` `1584:672` `1104:832`, portrait `720:1280` `832:1104` et carrée `960:960`.

* **Aleph 2.0** conserve la résolution de la vidéo d’entrée (jusqu’à 1080p). Les vidéos d’entrée doivent durer de 2 à 30 secondes et ne pas dépasser 30 images par seconde.

* **MiniMax H3 Max** accepte une `resolution` de `480p` ou `768p`. Les durées vont de 5 à 15 secondes. Il n’y a pas de paramètre `ratio`. En image vers vidéo, il accepte une première image, ou des images clés de début et de fin (d’au moins 256 pixels de chaque côté) ; le format de sortie suit l’image d’entrée. Le paramètre facultatif `promptExpansionMode` vaut `disabled`, `balanced` (par défaut) ou `quality`.

* **HappyWan** et **HappyWan Prime** prennent en charge 480p, 720p et 1080p (`auto_1080p` par défaut). Les durées vont de 2 à 45 secondes, et les prompts peuvent atteindre 25 000 caractères. Jusqu’à 50 images de référence (30 Mo chacune), 10 vidéos et 10 audios de référence ; chaque extrait dure de 2 à 45 secondes, et les références vidéo et audio totalisent chacune 45 secondes au plus. L’image vers vidéo accepte une image clé de début, de fin, ou les deux ; elles ne peuvent pas être combinées avec des images sans position, ni avec des références vidéo ou audio. La vidéo vers vidéo prend en charge `mode: "reference"` (par défaut), `mode: "edit"` et `mode: "extend"`. `edit` suit la durée et le cadrage de la vidéo d’entrée, et n’accepte donc pas `duration` ; `extend` suit son cadrage et n’accepte aucune autre référence. Pour `edit` et `extend`, utilisez un `ratio` automatique (`auto_480p`, `auto_720p` ou `auto_1080p`). La vidéo d’entrée et la sortie totalisent au plus 90 secondes.

* **HappyWan Prime** accepte aussi `auto_4k` dans tous les modes. En 4K, seuls le texte et les références acceptent les formats UHD `3840:2160` et DCI `4096:2160`. Les images clés peuvent utiliser les cinq autres [tailles 4K en pixels](/models/happywan_prime#happywan-prime-4k-output) ou `auto_4k`. Les modifications et prolongations exigent `auto_4k` pour une sortie 4K. `dynamicRange` vaut `sdr` par défaut ; `hdr` exige la 4K.

* **WAN 3.0** prend en charge 480p, 720p et 1080p (`auto_1080p` par défaut). Les durées vont de 2 à 30 secondes. Jusqu’à 10 images, 5 vidéos et 5 audios de référence (durée cumulée inférieure à 15 secondes pour la vidéo comme pour l’audio). L’image vers vidéo accepte une image de départ ou des images clés de début et de fin ; elles ne peuvent pas être combinées avec des références.

* **Seedance 2.6** (`seedance2_6`) prend en charge 22 formats `width:height` en 720p, 1080p et 4K (`1280:720` par défaut) ; il n’y a pas de sortie 480p. 720p : `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112` et `720:1280`. 1080p : `2206:946`, `1920:1080`, `1664:1248`, `1440:1440`, `1248:1664` et `1080:1920`. 4K : `4398:1886`, `3840:2160`, `3326:2494`, `2880:2880`, `2494:3326`, `2160:3840`, `3840:1646`, `3840:2880`, `3840:3840` et `2880:3840`. Les durées vont de 4 à 30 secondes, ou `auto`, et les prompts peuvent atteindre 15 000 caractères. Jusqu’à 30 images, 10 vidéos et 10 extraits audio de référence ; la vidéo vers vidéo réserve un emplacement vidéo à `promptVideo`. Les vidéos d’entrée et de référence doivent être au moins en 480p. La vidéo vers vidéo prend en charge les mêmes modes `reference`, `extend` et `edit` que Seedance 2.5. `extend` et `edit` n’acceptent pas `ratio` et produisent la résolution de la vidéo d’entrée : 4K pour une entrée 4K, 1080p pour une entrée supérieure à 720p, et 720p sinon. `outputFormat` vaut `mp4` (par défaut) ou `mov` sur les trois points de terminaison. Le mode brouillon n’est pas pris en charge : utilisez `seedance2_5`.

* **Seedance 2.5** prend en charge 24 formats `width:height` en 480p, 720p, 1080p et 4K (`1280:720` par défaut). Les formats 4K sont `3840:1646`, `3840:2160`, `3840:2880`, `3840:3840`, `2880:3840` et `2160:3840`. Les durées vont de 4 à 30 secondes. En 480p, les formats 16:9 / 9:16 utilisent `854:480` / `480:854`. Les vidéos d’entrée et de référence doivent être au moins en 480p. La vidéo vers vidéo prend en charge `mode: "reference"` (par défaut), `mode: "extend"` et `mode: "edit"`. `extend` et `edit` exigent `promptText`, n’acceptent pas `ratio` et conservent le format de la vidéo d’entrée ; `edit` exige aussi `duration: "auto"`. Les deux produisent du 1080p si la vidéo d’entrée dépasse 720p, et du 720p sinon. `draft: true` produit un aperçu en 480p au format demandé. Améliorez un aperçu réussi en 1080p sous 7 jours en envoyant `draftTaskId` en texte vers vidéo. Consultez le [mode brouillon](/models/seedance2_5#seedance-2-5-draft-mode). `outputFormat` vaut `mp4` (par défaut) ou `mov` sur les trois points de terminaison ; `mov` conserve une plus grande précision des couleurs pour l’étalonnage et le compositing. Les brouillons, améliorés ou non, sont toujours en `mp4` : `outputFormat: "mov"` est refusé avec `draft: true`, et `outputFormat` ne peut pas être combiné avec `draftTaskId`.

* **Seedance 2.5 Flash** (`seedance2_5_flash`) prend en charge 12 formats `width:height`, en 480p et 720p uniquement (`1280:720` par défaut) : `992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854`, `1470:630`, `1280:720`, `1112:834`, `960:960`, `834:1112` et `720:1280`. Les durées vont de 4 à 30 secondes, et les prompts peuvent atteindre 15 000 caractères. Jusqu’à 10 images, 5 vidéos et 5 extraits audio de référence ; la vidéo vers vidéo réserve un emplacement vidéo à `promptVideo`. Les vidéos d’entrée et de référence doivent être au moins en 480p. La vidéo vers vidéo prend en charge les mêmes modes `reference`, `extend` et `edit` que Seedance 2.5, avec un rendu en 720p. `outputFormat` vaut `mp4` (par défaut) ou `mov`. Le mode brouillon, le 1080p et la 4K ne sont pas pris en charge : utilisez `seedance2_5`.

* **Seedance 2.0** prend en charge 24 formats `width:height` en 480p, 720p, 1080p et 4K. `bitrate` vaut `standard` (par défaut) ou `high` sur les trois points de terminaison ; choisissez `bitrate` à `high` pour conserver plus de détails, avec un fichier plus lourd.

* **Seedance 2.0 Fast** prend en charge 12 formats `width:height`, en 480p et 720p uniquement. `bitrate` vaut `standard` (par défaut) ou `high` sur les trois points de terminaison ; choisissez `bitrate` à `high` pour conserver plus de détails, avec un fichier plus lourd.

* **Seedance 2.0 Mini** prend en charge 12 formats `width:height`, en 480p et 720p uniquement. `bitrate` vaut `standard` (par défaut) ou `high` sur les trois points de terminaison ; choisissez `bitrate` à `high` pour conserver plus de détails, avec un fichier plus lourd.

* **MiniMax H3** accepte les valeurs de `ratio` `adaptive`, `21:9`, `16:9`, `4:3`, `1:1`, `3:4` et `9:16`, avec une `resolution` de `768P` ou `2K` (`2K` par défaut). Les durées vont de 5 à 15 secondes. `adaptive` exige au moins une image ou une vidéo de référence. Les images clés (`position: first`/`last`) et les images de référence sans position ne peuvent pas être combinées ; l’audio de référence n’est valable qu’avec des images de référence sans position (pas avec des images clés).

* **Grok Imagine Video 1.5 en texte vers vidéo** accepte les valeurs de `ratio` `1:1`, `16:9`, `9:16`, `4:3`, `3:4`, `3:2` et `2:3`, avec une `resolution` de `480p`, `720p` ou `1080p` (`480p` par défaut). Les durées vont de 1 à 15 secondes. Jusqu’à 7 images de référence (citées dans le prompt avec `[Image 1]`, `[Image 2]`, …) et 3 audios de référence (de 3 à 15 secondes chacun). Les références audio exigent au moins une image de référence, et les requêtes avec images de référence sont limitées à 720p.

* **Grok Imagine Video 1.5 en image vers vidéo** utilise `resolution` (`480p` / `720p` / `1080p`, `480p` par défaut) pour définir la qualité de sortie. Le format de sortie suit l’image d’entrée. `promptImage` n’accepte qu’une seule image `first`.

* **Grok Imagine Video 1.5 Lite en texte vers vidéo** prend en charge 21 formats `width:height` en 480p, 720p et 1080p (`848:480` par défaut), en 16:9, 9:16, 1:1, 4:3, 3:4, 3:2 et 2:3 — par exemple `848:480`, `1280:720`, `720:1280`, `720:720` et `1904:1072`. Les tailles 1080p sont générées en 720p puis agrandies. Les durées vont de 1 à 15 secondes (8 par défaut). Les références d’images et d’audio ne sont pas prises en charge.

* **Grok Imagine Video 1.5 Lite en image vers vidéo** utilise les valeurs de `ratio` `auto_480p`, `auto_720p` ou `auto_1080p` (`auto_480p` par défaut) pour définir la qualité de sortie ; le format de sortie suit l’image d’entrée, et `auto_1080p` est généré en 720p puis agrandi. `promptImage` n’accepte qu’une seule image `first`, et `promptText` est facultatif.

* **PixVerse V7** (`pixverse_v7`) génère de 3 à 60 secondes (5 par défaut) avec une `resolution` de `480p`, `720p` (par défaut), `1080p` ou `2k`, un audio natif activable (`audio` vaut `true` par défaut) et un `seed` facultatif (`0`–`2147483647`). Les prompts acceptent jusqu’à 2 048 octets UTF-8 et citent les références avec `@Image1`, `@Image2`, `@<tag>`, `@Video1` et `@Audio1`. En texte vers vidéo sans référence visuelle, `ratio` vaut `16:9` (par défaut), `4:3`, `3:2`, `21:9`, `1:1`, `9:16`, `3:4` ou `2:3` (`auto` est refusé sans image ni vidéo de référence). En texte vers vidéo avec des images ou vidéos de référence, ou en vidéo vers vidéo, `ratio` vaut `auto` par défaut et accepte aussi ces 8 formats. L’image vers vidéo prend une première image (`promptImage` sous forme d’URI ou de `[{ uri, position: "first" }]`), rend `promptText` facultatif, n’utilise pas `ratio` (la sortie suit le format de l’image d’entrée) et ne peut pas être combinée avec des références. Le texte vers vidéo et la vidéo vers vidéo acceptent jusqu’à 30 `references` d’images (`{ uri, tag? }` ; les images de plus de 2048 px d’un côté sont automatiquement réduites pour tenir dans 2048×2048), jusqu’à 5 `referenceVideos` MP4/MOV (4 en vidéo vers vidéo, car `promptVideo` occupe 1 emplacement ; de 3 à 30 secondes par extrait, 30 secondes au total ; jusqu’à 32 Mo par URL HTTPS ou 47 Mo par [téléversement éphémère](/assets/uploads)), et jusqu’à 5 extraits `referenceAudio` MP3/M4A/WAV (de 3 à 30 secondes chacun, 30 secondes au total, 15 Mo maximum chacun ; au moins une image ou vidéo de référence est requise).

* **Kling 4.5** (`kling_4_5`) génère de 3 à 45 secondes (5 par défaut), ou laisse le modèle déduire la durée du prompt avec `duration: "auto"` (30 secondes à défaut), avec audio natif en texte vers vidéo et en image vers vidéo (la vidéo vers vidéo n’est pas prise en charge). Le texte vers vidéo accepte 12 valeurs de `ratio` en pixels, en 480p (`992:432`, `854:480`, `752:560`, `640:640`, `560:752`, `480:854`) et en 1080p (`2206:946`, `1920:1080` par défaut, `1664:1248`, `1440:1440`, `1248:1664`, `1080:1920`), ainsi que `auto_480p` et `auto_1080p`, qui déduisent le format du prompt (16:9 à défaut). L’image vers vidéo accepte les valeurs de `ratio` `auto_480p` et `auto_1080p` (par défaut) et conserve le format de l’image d’entrée. `promptImage` prend l’URI d’une image (la première), ou 1 à 2 images avec `position: "first"` et/ou `"last"` ; chacune peut être fournie seule. Les images doivent être en JPG, JPEG ou PNG, mesurer au moins 300 px de chaque côté, avoir un rapport largeur/hauteur de 0,4 à 2,5 (2:5 à 5:2) et peser au plus 30 Mo. `promptText` accepte jusqu’à 52 000 caractères en anglais ou 22 000 dans une autre langue (limite partagée si les langues sont mélangées), et est facultatif en image vers vidéo. Définissez `draft: true` ou choisissez un format 480p pour obtenir un aperçu en 480p, puis améliorez un aperçu réussi en 1080p sous 14 jours en envoyant uniquement `model: "kling_4_5"` et `draftTaskId` à `POST /v1/text_to_video`.

* **Kling 4.0 Flash** (`kling_4_flash`) génère de 3 à 20 secondes (5 par défaut) en 720p, audio compris. En texte vers vidéo, `ratio` vaut `1280:720` (par défaut), `720:1280`, `960:960`, `1464:628` ou `auto_720p`. Les anciennes valeurs `940:940` et `1460:624` restent acceptées comme alias. L’image vers vidéo prend une première image, sans image intermédiaire ni finale ; omettez `ratio` ou utilisez `auto_720p` pour suivre son cadrage. La vidéo vers vidéo accepte aussi `duration` et les formats du texte vers vidéo, avec `auto_720p` par défaut. Les trois points de terminaison acceptent des `references` d’images et des `referenceVideos` : au plus 10 images, première image comprise, et 5 vidéos totalisant 20 secondes au plus, vidéo source comprise. Les vidéos d’entrée doivent durer de 3 à 21 secondes ; au-delà de 20 secondes, elles sont coupées avant la génération, et la facturation est plafonnée à 20 secondes par extrait. Les premières images et les vidéos doivent avoir un rapport largeur/hauteur de 0,4 à 2,5. Les images doivent mesurer au moins 300 px de chaque côté ; les vidéos, au moins 700 px de chaque côté, à 24–60 i/s. `promptText` accepte jusqu’à 26 000 caractères en anglais ou 11 000 dans une autre langue, avec une limite partagée si les langues sont mélangées ; il ne peut être omis qu’en image vers vidéo sans références.

* **Kling 4.0** prend en charge des durées de 3 à 30 secondes (5 par défaut) en `720p` (par défaut) ou `1080p`. En texte vers vidéo, `ratio` choisit la taille de sortie : `1280:720`, `720:1280`, `940:940` ou `1460:624` en 720p ; `1920:1080`, `1080:1920`, `1440:1440` ou `2200:940` en 1080p. Utilisez `auto_720p` ou `auto_1080p` pour laisser le modèle choisir le cadrage. La sortie par défaut est en 720p paysage. L’image vers vidéo et la vidéo vers vidéo acceptent les valeurs automatiques pour choisir la qualité en conservant le cadrage d’entrée. L’image vers vidéo suit la première image : `promptImage` est une image, ou un tableau contenant exactement une image `first`, jusqu’à 8 images `middle` dans l’ordre du tableau et une image `last` facultative. Les `references` sont des images de personnages, d’objets ou de styles ; images clés et références totalisent 10 au plus. `referenceVideos` accepte jusqu’à 5 vidéos (style, mouvement ou caméra), chacune de 3 à 31 secondes à 24–60 i/s, d’au moins 700 px de chaque côté, avec un rapport largeur/hauteur de 0,4 à 2,5, pour 30 secondes au total ; les extraits de plus de 30 secondes sont ramenés à 30. La vidéo vers vidéo modifie un extrait source et n’accepte pas `duration` ; la durée et le cadrage suivent la source, avec jusqu’à 10 images de référence. Les images de prompt et de référence doivent mesurer au moins 300 px de chaque côté. `promptText` accepte jusqu’à 26 000 caractères en anglais ou 11 000 dans une autre langue, avec une limite partagée si les langues sont mélangées. `promptText` est obligatoire, sauf en image vers vidéo avec des images clés seules.

* **Kling 2.5 Turbo Pro** en texte vers vidéo prend en charge `1920:1080` (par défaut), `1440:1440` et `1080:1920`. `1280:720`, `720:720` et `720:1280` restent acceptés. Les durées sont de 5 ou 10 secondes (5 par défaut). L’image vers vidéo suit l’image d’entrée et accepte une première image, ou la première et la dernière. `cfgScale` va de 0 à 1 (0,5 par défaut). Les images de prompt doivent mesurer au moins 300 px de chaque côté.

* **Kling 3.0 Standard, Pro et 4K** prennent en charge des durées de 3 à 15 secondes (5 par défaut). En texte vers vidéo, `ratio` vaut `1280:720`, `720:1280` ou `960:960` (Standard), `1920:1080`, `1080:1920` ou `1440:1440` (Pro), et `3840:2160`, `2160:3840` ou `2880:2880` (4K). L’image vers vidéo accepte une première image, ou la première et la dernière ; `ratio` est facultatif et, si les deux images clés sont fournies, le format de sortie suit la première. `audio` vaut `true` par défaut. `cfgScale` va de 0 à 1 (0,5 par défaut). `providerSettings.multiPrompt` accepte jusqu’à 6 segments (prompts de 3 à 512 caractères) ; leur durée totale va de 3 à 15 secondes. `promptText` est obligatoire lorsque `shotType` vaut `intelligence`. Les images de prompt doivent mesurer au moins 300 px de chaque côté.

* **Kling O3 Standard, Pro et 4K** ont les mêmes durées, formats et valeur par défaut d’`audio` que Kling 3.0. L’image vers vidéo accepte aussi jusqu’à 7 images de référence, images clés comprises. Une image clé de fin et `multiPrompt` ne peuvent pas être combinés. La vidéo vers vidéo modifie un extrait de 10 secondes au plus, dont la largeur et la hauteur sont comprises entre 720 px et 3840 px, avec jusqu’à 4 images de référence. `providerSettings.keepOriginalSound` vaut `true` par défaut. `multiPrompt` s’applique au texte vers vidéo et à l’image vers vidéo.

* **HappyHorse 1.0 en texte vers vidéo** prend en charge 10 formats `width:height` en 720p et 1080p (`1280:720`, `1920:1080`, `720:1280`, `1080:1920`, `960:960`, `1440:1440`, `1108:832`, `1662:1248`, `832:1108`, `1248:1662`).

* **HappyHorse 1.0 en image vers vidéo** utilise `resolution` (`720P` / `1080P`, `720P` par défaut) pour définir la qualité de sortie. Le format de sortie suit l’image d’entrée. Les images de prompt doivent mesurer au moins 300 px de chaque côté.

* **Gemini Omni 1.2 Flash** (`gemini_omni_flash_1.2`) accepte des prompts jusqu’à 4 000 caractères et génère de 3 à 15 secondes, ou une durée choisie par le modèle avec `duration: "auto"` (par défaut). Le texte vers vidéo et l’image vers vidéo utilisent les valeurs de `ratio` en pixels `640:360`, `360:640`, `1280:720` (par défaut), `720:1280`, `1920:1080`, `1080:1920`, `3840:2160` ou `2160:3840`. Le texte vers vidéo accepte jusqu’à 5 `references` d’images et 3 `referenceVideos` de 10 secondes au plus chacune. L’image vers vidéo exige une première image et accepte une dernière image facultative, sans autre référence. La vidéo vers vidéo prend une seule `videoUri` : `mode: "reference"` (par défaut) accepte jusqu’à 10 secondes d’entrée et 5 images de référence ; `mode: "extend"` accepte jusqu’à 30 secondes d’entrée et aucune image de référence ; `mode: "edit"` exige une entrée de moins de 10 secondes, accepte jusqu’à 5 images de référence et exige `duration: "auto"`. En mode reference, utilisez `ratio` ; en mode edit ou extend, utilisez `resolution` (`360p`, `720p`, `1080p` ou `4k`, `720p` par défaut) et omettez `ratio`, car l’orientation suit l’entrée. Toutes les images et vidéos d’entrée doivent tenir ensemble dans 64 Mio.

* **Gemini Omni Flash en texte vers vidéo** et en **image vers vidéo** ne prend en charge que les sorties paysage `1280:720` et portrait `720:1280` (toujours en 720p, `1280:720` par défaut).

* **Gemini Omni Flash en vidéo vers vidéo** n’a pas de paramètre `ratio` ; la sortie est en 720p, avec une orientation (paysage 16:9 ou portrait 9:16) alignée sur la vidéo d’entrée. Les vidéos d’entrée durent 10 secondes au plus.

* **Magnific Video Upscaler** (`magnific_video_upscaler_creative`) accepte des vidéos d’entrée jusqu’à 30 secondes. Définissez `resolution` sur `720p`, `1k`, `2k` (par défaut) ou `4k` selon la qualité visée. Incluez `model: magnific_video_upscaler_creative` sur `POST /v1/video_upscale`.

* **Enhance Frame Rate** (`enhance_frame_rate`) accepte des vidéos d’entrée jusqu’à 300 secondes. Le paramètre obligatoire `targetFramerate` vaut `24`, `25`, `30`, `48`, `50`, `60`, `120`, `23_98`, `29_97` ou `59_94`. Incluez `model: enhance_frame_rate` sur `POST /v1/video_upscale`.

* Sur `POST /v1/video_to_audio`, **Mirelo SFX 2.1** (`mirelo_sfx_2_1`) et **Mirelo SFX 2.0** (`mirelo_sfx_2_0`) prennent une `videoUri` et ne renvoient que l’audio synchronisé, pas de vidéo. La vidéo d’entrée dure 600 secondes au plus. `duration` est obligatoire : de 1 à 600 secondes, sans dépasser la vidéo d’entrée.

Si votre ressource d’entrée ne correspond pas exactement au `ratio` indiqué, le modèle la recadre automatiquement depuis le centre au format demandé.

Les modèles tiers (par exemple `veo3.1`, `veo3.1_fast`, `wan3`, `happywan`, `happywan_prime`, `h3_max`, `minimax_h3_image`, `grok_imagine_1_5`, `grok_imagine_1_5_lite`, `grok_imagine_image_2`, `muse_image`, `seedream5_flash`, `bria_fibo_1_5`, `bria_fibo_edit_1_5`, `gpt_image_2_5_flare`, `gpt_image_2_5_sunburst`, `gpt_image_2_6_flare`, `gpt_image_2_6_sunburst`, `nano_banana_3`, `nano_banana_2.1`, `gemini_image3.1_flash_lite`, `ideogram_4_5`, `ideogram_4_0`, `happyhorse_1_0`, `gemini_omni_flash`, `gemini_omni_flash_1.2`, `pixverse_v7`, `kling_4_5`, `kling_4_flash`, `kling_4`, `kling2.5_turbo_pro`, `kling3.0_standard`, `kling3.0_pro`, `kling3.0_4k`, `klingO3_standard`, `klingO3_pro`, `klingO3_4k`, etc.) peuvent recadrer ou redimensionner les entrées autrement.

### Entrées pour les maillages 3D {#3d-mesh-inputs}

Sur `POST /v1/image_to_mesh`, fournissez des vues d’un même objet :

| Modèle | Champ d’image | Exigences des références |
| - | - | - |
| Trellis 2 (`trellis_2`) | `imageUri` | Une seule image ; chaque dimension de 4 096 pixels au plus |
| Tripo H3.1 (`tripo3d_h3_1`) | `referenceImages[].uri` | De 1 à 4 images ; chaque dimension de 8 000 pixels au plus |
| Tripo H3.5 (`tripo3d_h3_5`) | `referenceImages[].uri` | De 1 à 4 images |
| Hunyuan 3D 3.1 Pro (`hunyuan_3d_3_1_pro`) | `referenceImages[].uri` | De 1 à 8 images ; chaque dimension de 128 à 5 000 pixels ; 8 Mio au plus par image |

Les formats d’image et les limites de taille communs ci-dessus s’appliquent aussi, y compris la limite plus basse des data URI. Le plafond de 8 Mio de Hunyuan vaut également pour les téléversements éphémères.

Avec Tripo, une image seule peut omettre `type`. Avec plusieurs images, chacune doit avoir un `type` distinct et les vues doivent former une suite sans lacune : `front`, `left`, `back`, `right`. Par exemple, deux images doivent être front et left, et non front et back.

Avec Hunyuan, incluez une vue de face et donnez à chaque image un `type` différent : `front`, `back`, `left`, `right`, `top`, `bottom`, `left_front` ou `right_front`. Sans `type`, la valeur par défaut est `front`.

Ces modèles n’acceptent pas de `ratio` de sortie ; la règle de recadrage central des vidéos ne s’applique pas. Les requêtes image vers maillage n’acceptent pas `promptText`. Pour générer à partir de texte seul avec Tripo ou Hunyuan, utilisez `POST /v1/text_to_mesh` avec un `promptText` non vide de 1 024 caractères au plus, sans image de référence.

### Images de référence {#image-references}

Les images de référence trop grandes ou trop petites pour le modèle choisi peuvent être redimensionnées. Il est déconseillé de fournir des images de référence de moins de 640×640 px ou de plus de 4K.

#### Entrées de Muse Image 2 {#muse-image-2-inputs}

Muse Image 2 (`muse_image_2`) accepte jusqu’à 10 `referenceImages`, chacune avec une `uri` et un `tag` unique facultatif. Aucun côté ne peut dépasser 5 000 pixels. Les formats d’image et limites de taille communs s’appliquent.

Pour les images de référence de Muse Image 2 comme de Muse Video 2, les tags doivent compter de 3 à 16 caractères, commencer par une lettre et ne contenir que des lettres, des chiffres et des tirets bas. Citez un tag dans `promptText` avec `@tag`. Consultez [Muse Image 2](/models/muse_image_2#muse-image-2) pour les formats de sortie, le nombre d’images et les proportions.

#### Entrées de Seedream 5.5 {#seedream-5-5-inputs}

Seedream 5.5 (`seedream5.5`) accepte des prompts jusqu’à 4 000 caractères et jusqu’à 10 `referenceImages`. Désignez les images dans le prompt par leur ordre dans le tableau (Figure 1, Figure 2, etc.). Le `ratio`, obligatoire, est l’une des 24 tailles `width:height` en pixels, en 1K, 1.5K et 2K, ou `auto_1k`, `auto_1.5k` ou `auto_2k` pour laisser le modèle choisir le format. `outputFormat` vaut `png` (par défaut) ou `jpeg`. `background` vaut `transparent` ou `opaque` ; omettez-le pour laisser le modèle décider d’après le prompt. Un arrière-plan transparent exige une sortie PNG. `outputCount` accepte de 1 à 4 (1 par défaut).

| Format d’image | 1K | 1.5K | 2K |
| - | - | - | - |
| 1:1 | `1024:1024` | `1536:1536` | `2048:2048` |
| 4:3 | `1152:864` | `1792:1344` | `2368:1776` |
| 3:4 | `864:1152` | `1344:1792` | `1776:2368` |
| 16:9 | `1424:800` | `2048:1152` | `2816:1584` |
| 9:16 | `800:1424` | `1152:2048` | `1584:2816` |
| 3:2 | `1248:832` | `1872:1248` | `2496:1664` |
| 2:3 | `832:1248` | `1248:1872` | `1664:2496` |
| 21:9 | `1568:672` | `2352:1008` | `3136:1344` |

#### Entrées de MiniMax H3 Image {#minimax-h3-image-inputs}

MiniMax H3 Image (`minimax_h3_image`) accepte des prompts jusqu’à 32 000 caractères et jusqu’à 16 `referenceImages`. Désignez les images dans le prompt par leur ordre dans le tableau (image 1, image 2, etc.). Chaque image de référence doit mesurer au moins 128 pixels de chaque côté, avec un format de 1:4 à 4:1. Le `ratio`, obligatoire, est l’une des 45 tailles `width:height` en pixels, en 1K, 2K et 4K, ou `auto_1k`, `auto_2k` ou `auto_4k` pour laisser le modèle choisir le cadrage à ce niveau. `highspeed` vaut false par défaut et sélectionne le modèle Highspeed, plus rapide. `outputCount` accepte de 1 à 10 (1 par défaut). Consultez les [tableaux de tarifs](/guides/pricing#minimax-h3-image).

| Format d’image | 1K | 2K | 4K |
| - | - | - | - |
| 1:1 | `1024:1024` | `2048:2048` | `4096:4096` |
| 5:4 | `1152:928` | `2304:1824` | `4576:3648` |
| 4:5 | `928:1152` | `1824:2304` | `3648:4576` |
| 4:3 | `1184:896` | `2368:1760` | `4736:3552` |
| 3:4 | `896:1184` | `1760:2368` | `3552:4736` |
| 3:2 | `1248:832` | `2496:1664` | `5024:3360` |
| 2:3 | `832:1248` | `1664:2496` | `3360:5024` |
| 16:9 | `1376:768` | `2720:1536` | `5472:3072` |
| 9:16 | `768:1376` | `1536:2720` | `3072:5472` |
| 2:1 | `1440:736` | `2912:1440` | `5792:2912` |
| 1:2 | `736:1440` | `1440:2912` | `2912:5792` |
| 21:9 | `1568:672` | `3136:1344` | `6272:2688` |
| 9:21 | `672:1568` | `1344:3136` | `2688:6272` |
| 3:1 | `1760:576` | `3552:1184` | `7104:2368` |
| 1:3 | `576:1760` | `1184:3552` | `2368:7104` |

#### Entrées de Krea Image 3 {#krea-image-3-inputs}

Krea Image 3 (`krea_image_3`) accepte des prompts jusqu’à 5 000 caractères et jusqu’à 7 `referenceImages` à modifier ou à combiner. Désignez les images dans le prompt par leur ordre dans le tableau (la première image, la deuxième image, etc.). Le `ratio`, obligatoire, est l’une des 10 tailles `width:height` en pixels, toutes en 2K, ou `auto`, qui choisit la taille la plus proche de la première image de référence et renvoie `2048:2048` sans image de référence. `negativePromptText` accepte jusqu’à 1 024 caractères. Ce n’est qu’une indication : les éléments cités peuvent quand même apparaître. Évitez plutôt de mentionner les éléments indésirables dans `promptText`. Consultez les [tarifs](/guides/pricing#image-generation-pricing).

| Format d’image | 2K |
| - | - |
| 1:1 | `2048:2048` |
| 4:5 | `1824:2288` |
| 3:4 | `1776:2368` |
| 2:3 | `1680:2512` |
| 9:16 | `1536:2736` |
| 5:4 | `2288:1824` |
| 4:3 | `2368:1776` |
| 3:2 | `2512:1680` |
| 16:9 | `2736:1536` |
| 21:9 | `3136:1344` |

#### Entrées de Seedream Layers {#seedream-layers-inputs}

Seedream 5 Pro Layers (`seedream5_pro_layers`) et Seedream 5.5 Layers (`seedream5.5_layers`) acceptent chacun une seule image source. Utilisez du PNG ou du JPEG ; le WebP et les autres formats ne sont pas pris en charge. La source doit compter entre 262 144 pixels et 36 mégapixels au total, avec un format de 1:16 à 16:1. Elle ne doit pas dépasser 30 Mo, sous réserve des limites plus basses des [entrées par URL et data URI](#size-limits). Aucun côté ne peut dépasser 8 000 pixels. Le minimum porte sur le nombre total de pixels : chaque côté n’a donc pas besoin d’atteindre 512 pixels.

#### Entrées de GPT Image 2.6 {#gpt-image-2-6-inputs}

GPT Image 2.6 Flare (`gpt_image_2_6_flare`) et Sunburst (`gpt_image_2_6_sunburst`) acceptent des prompts jusqu’à 32 000 caractères et jusqu’à 16 `referenceImages`. Désignez les images par leur ordre dans le tableau, et non par `tag` ; les tags sont des étiquettes et ne sont pas transmis au modèle. Le `ratio`, obligatoire, est l’une des 30 tailles `width:height` en pixels, en 1K, 2K et 4K, ou `auto`. Consultez les [tableaux des tailles et des tarifs](/guides/pricing#gpt-image-2-6-flare-and-sunburst). Les deux acceptent `quality` et `reasoningEffort` à `low`, `medium` ou `high` (`high` par défaut pour les deux), `background` à `auto` (par défaut), `opaque` ou `transparent`, et `outputCount` de 1 à 10 (1 par défaut). `outputFormat` vaut `png` par défaut et accepte aussi `jpeg`, `webp`, `gif` et `svg`. Le JPEG ne permet pas d’arrière-plan transparent. Le GIF et le SVG n’acceptent pas d’images de référence, et le GIF exige `ratio: "auto"`. Pour une sortie GIF uniquement, `frameCount` accepte de 2 à 16 images et `frameDurationMs` de 20 à 2 000 millisecondes par image.

#### Entrées d’Ideogram Vector {#ideogram-vector-inputs}

Ideogram Vector (`ideogram_vector`) accepte jusqu’à 5 `referenceImages` en [texte vers image](/api/text-to-image) pour guider l’illustration, avec un prompt de 9 500 caractères au plus. `ratio` n’accepte que `auto`, qui laisse le modèle choisir le cadrage du SVG. Pour vectoriser une image source, envoyez plutôt une `imageUri` à `POST /v1/image_to_vector`. Ce point de terminaison n’accepte pas de prompt, et `vectorizationMode` vaut `default` (par défaut, conserve plus de détails) ou `simple` (moins de formes).

### Exigences de format des ressources d’entrée {#input-asset-aspect-ratio-requirements}

Pour les modèles qui acceptent des images ou vidéos de référence, le rapport largeur ÷ hauteur de la ressource doit se situer dans les plages ci-dessous :

| Modèle | Type d’entrée | Rapport minimal | Rapport maximal |
| - | - | - | - |
| Gen-4 Turbo image vers vidéo | Image de prompt | 0.5 | 2.358 |
| Gen-4 image vers vidéo | Image de prompt | 0.5 | 2.358 |
| Gen-4.5 image vers vidéo | Image de prompt | 0.5 | 2 |
| Act-Two | Image du personnage | 0.5 | 2.358 |
| Act-Two | Vidéo du personnage | 0.5 | 2.358 |
| Act-Two | Vidéo de référence | 0.5 | 2.358 |
| Seedance 2.6 image vers vidéo | Image de prompt (first/last/reference) | 0.4 | 2.5 |
| Seedance 2.6 texte vers vidéo | Image de référence | 0.4 | 2.5 |
| Seedance 2.6 vidéo vers vidéo | Image de référence | 0.4 | 2.5 |
| Seedance 2.5 image vers vidéo | Image de prompt (first/last/reference) | 0.4 | 2.5 |
| Seedance 2.5 texte vers vidéo | Image de référence | 0.4 | 2.5 |
| Seedance 2.5 vidéo vers vidéo | Image de référence | 0.4 | 2.5 |
| Seedance 2 image vers vidéo | Image de prompt (first/last/reference) | 0.4 | 2.5 |
| Seedance 2 texte vers vidéo | Image de référence | 0.4 | 2.5 |
| Seedance 2 vidéo vers vidéo | Image de référence | 0.4 | 2.5 |
| Seedance 2.0 Fast image vers vidéo | Image de prompt (first/last/reference) | 0.4 | 2.5 |
| Seedance 2.0 Fast texte vers vidéo | Image de référence | 0.4 | 2.5 |
| Seedance 2.0 Fast vidéo vers vidéo | Image de référence | 0.4 | 2.5 |
| Seedance 2.0 Mini image vers vidéo | Image de prompt (first/last/reference) | 0.4 | 2.5 |
| Seedance 2.0 Mini texte vers vidéo | Image de référence | 0.4 | 2.5 |
| Seedance 2.0 Mini vidéo vers vidéo | Image de référence | 0.4 | 2.5 |
| MiniMax H3 Max image vers vidéo | Image de prompt (first/last) | 0.2 | 4 |
| MiniMax H3 image vers vidéo | Image de prompt (first/last/reference) | 0.2 | 4 |
| MiniMax H3 texte vers vidéo | Image de référence | 0.2 | 4 |
| MiniMax H3 vidéo vers vidéo | Image de référence | 0.2 | 4 |
| MiniMax H3 Image texte vers image | Image de référence | 0.25 | 4 |
| Veo 3.1 / 3.1 Fast image vers vidéo | Images clés de début/fin | 0.5 | 2 |
| HappyHorse 1.0 image vers vidéo | Image de prompt | 0.55 | 1.8 |
| Kling 4.5 image vers vidéo | Image de prompt (first/last) | 0.4 | 2.5 |
| Kling 4.0 image vers vidéo | Image de prompt (first/middle/last), image de référence | 0.4 | 2.5 |
| Kling 4.0 texte vers vidéo | Image de référence | 0.4 | 2.5 |
| Kling 4.0 vidéo vers vidéo | Image de référence | 0.4 | 2.5 |
| Kling 2.5 Turbo Pro image vers vidéo | Image de prompt (first/last) | 0.4 | 2.5 |
| Kling 3.0 image vers vidéo | Image de prompt (first/last) | 0.4 | 2.5 |
| Kling O3 image vers vidéo | Image de prompt (first/last), image de référence | 0.4 | 2.5 |
| Kling O3 vidéo vers vidéo | Image de référence | 0.4 | 2.5 |
| Kling 4.0 Flash | Première image, vidéo d’entrée/de référence | 0.4 | 2.5 |
| Gemini Omni 1.2 Flash image vers vidéo | Première et dernière images | 0.5 | 2 |
| Gemini Omni Flash image vers vidéo | Image de prompt | 0.5 | 2 |
| Gemini 2.5 Flash texte vers image | Image de référence | 0.25 | 4 |
| Nano Banana 3 texte vers image | Image de référence | 0.25 | 4 |
| Nano Banana 2.1 texte vers image | Image de référence | 0.25 | 4 |
| Nano Banana 2 Lite texte vers image | Image de référence | 0.25 | 4 |
| Ideogram 4.5 texte vers image | Image de référence, masque | 0.167 | 6 |

Les modèles Seedance ne rejettent pas les images hors plage. Avant la génération, l’image est complétée par des bandes noires jusqu’au format accepté le plus proche : en haut et en bas au-delà de 2,5, à gauche et à droite en dessous de 0,4.
