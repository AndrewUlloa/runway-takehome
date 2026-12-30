---
outdated: true
title: Importer un fichier
summary: Envoyez des fichiers jusqu’à 200 Mo. Vous obtenez une adresse temporaire, utilisable dans toute requête pendant 24 heures.
type: guide
updated: 2026-12-30
related:
  - /assets/inputs: Formats et limites pour chaque type de fichier
  - /errors/troubleshooting: Corriger un fichier refusé
---

## Quand importer un fichier {#when-to-upload}

Importez un fichier quand il dépasse la limite d’un lien ou d’un URI de données, ou quand vous voulez l’utiliser plusieurs fois.

| | |
| --- | --- |
| Lien HTTPS | Jusqu’à 16 Mo pour les images, 32 Mo pour la vidéo et le son |
| URI de données | Jusqu’à 5 Mo une fois encodé, soit environ 3,3 Mo sur le disque. |
| Import | De 512 octets à 200 Mo |

## Importer avec un SDK {#upload-with-an-sdk}

::sample upload

La réponse contient une adresse `runway://`. Utilisez-la partout où une requête accepte un lien, comme dans `promptImage`.

Si le fichier est en mémoire, donnez-lui un nom avec la bonne extension, car l’API en déduit le type.

::sample upload-from-memory

En Python, vous pouvez passer un chemin, ou une paire nom et contenu. En Node, un flux de fichier ou un `File`. Enveloppez un `Buffer`, un `Blob` ou une `Response` dans `toFile`.

## Importer avec HTTP {#upload-over-http}

Demandez d’abord un emplacement avec `POST /v1/uploads`.

::sample upload-request

La réponse indique où envoyer le fichier.

::sample upload-slot

Envoyez ensuite un formulaire à `uploadUrl` avec tous les éléments de `fields`, et le fichier en dernier, dans un champ nommé `file`. En cas de succès, utilisez `runwayUri` dans vos requêtes.

Si l’import échoue, demandez un nouvel emplacement au lieu de renvoyer le fichier vers l’ancien.

## Limites à connaître {#limits-to-know}

- L’adresse fonctionne pendant 24 heures. Ensuite, importez de nouveau le fichier.
- Il vous faut des crédits achetés avant de pouvoir importer un fichier.
- La fréquence des imports est limitée : réutilisez une adresse tant qu’elle fonctionne.
