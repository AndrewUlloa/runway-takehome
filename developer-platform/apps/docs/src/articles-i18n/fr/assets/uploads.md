---
title: Téléversements éphémères
summary: Téléverser des fichiers volumineux vers Runway Dev pour les traiter
type: guide
updated: 2026-12-30
related:
  - /assets/inputs: Formats et limites pour chaque type de fichier
  - /errors/troubleshooting: Corriger un fichier refusé
---

Lorsque vous fournissez des fichiers en [entrée](/assets/inputs), les ressources transmises par URL ou data URI sont soumises à des limites de taille. Les URL doivent être téléchargées et les data URI traitées avec le corps de la requête, ce qui consomme des ressources au lancement de la génération. Pour éviter ces limites, vous pouvez téléverser des fichiers éphémères vers Runway Dev avec l’API de téléversement.

## Téléverser des fichiers {#uploading-files}

Vous pouvez téléverser un fichier vers Runway avec nos [SDK](/api-details/sdks).

**Node**

Vous pouvez passer à `createEphemeral` des flux `fs` de Node, des `File` ou des [objets semblables à `File`](https://github.com/runwayml/sdk-node/blob/main/src/internal/to-file.ts#L37-L52).

::sample upload

Les autres fichiers peuvent être téléversés en les passant à la fonction auxiliaire `toFile` de `@runwayml/sdk`. Types pris en charge :

* `Blob` et [objets semblables à `Blob`](https://github.com/runwayml/sdk-node/blob/main/src/internal/to-file.ts#L11-L32)
* `Buffer`
* `ArrayBuffer`
* Tableaux typés (par exemple `Uint8Array`)
* `DataView`
* `Response` et [objets semblables à `Response`](https://github.com/runwayml/sdk-node/blob/main/src/internal/to-file.ts#L57-L66)
* Tout objet [itérateur asynchrone](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncIterator) qui produit des `string`, `Buffer`, `ArrayBuffer`, `ArrayBufferView`, objets semblables à `Blob` ou `DataView`.

::sample upload-from-memory

**Python**

Vous pouvez passer les types suivants à `create_ephemeral` :

* Un objet `pathlib.Path` ou un objet qui implémente `os.PathLike`
* Un objet `IOBase` (par exemple `BytesIO`) doté d’une propriété `name` contenant le nom du fichier

Si vous n’avez ni `Path` ni `IOBase` nommé, vous pouvez passer un couple `(filename, content)`, où `filename` est le nom du fichier et `content` l’un des éléments suivants :

* Un objet semblable à un fichier (par exemple le résultat de `open()`)
* `bytes`

L’URI `runway://` obtenue peut être utilisée partout où l’API accepte une URL ou une data URI.

### À savoir {#considerations}

* Les URI `runway://` ne sont valables que 24 heures.
* La taille maximale d’un fichier est de 200 Mo, la taille minimale de 512 octets.
* Vous devez avoir acheté des crédits pour utiliser cette fonctionnalité.
* Le téléversement de fichiers éphémères est soumis à une limite de débit.

Un téléversement éphémère peut servir plusieurs fois, ce qui économise de la bande passante. Si vous comptez réutiliser un fichier, pensez-y. L’URI expire toutefois 24 heures après sa création, et le fichier doit alors être téléversé à nouveau.

## Utiliser les téléversements éphémères sans SDK {#using-ephemeral-uploads-without-an-sdk}

> [!NOTE] Astuce
> Consultez la [référence de l’API](/api) pour tous les détails sur le point de terminaison `/v1/uploads`.

Si vous utilisez directement notre API REST, les téléversements éphémères restent disponibles. Appelez `POST /v1/uploads` avec le corps JSON suivant pour en démarrer un :

::sample upload-request

* `filename` : une chaîne contenant le nom du fichier à téléverser. L’extension doit correspondre au contenu du fichier.
* `type` : doit valoir `"ephemeral"`.

Le serveur répond avec les informations suivantes :

::sample upload-slot

La valeur `runwayUri` est celle à utiliser lorsque vous créez une génération sur Runway Dev.

Pour téléverser le fichier vers les serveurs de Runway, envoyez une requête `POST` à l’URL `uploadUrl`. Transmettez les champs du dictionnaire `fields` dans un corps POST de type multipart, et le contenu du fichier dans le champ `file`.

Une fois le téléversement terminé, l’URI `runway://` est prête à l’emploi.

Si le téléversement échoue, ne réessayez pas. Envoyez une nouvelle requête à `/v1/uploads` et recommencez. Suivez nos recommandations pour la [gestion des erreurs](/errors/errors) afin que votre intégration gère solidement les différents types d’échec.
