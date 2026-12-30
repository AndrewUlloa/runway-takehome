---
outdated: true
title: Base de connaissances
summary: Donnez des documents à un personnage pour qu’il réponde à partir de vos informations.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/server-tools: Chercher des informations qui changent
  - /characters/concepts#change-it-for-one-call: Lui parler d’une personne en particulier
---

## Que mettre dans un document {#what-to-put-in-a-document}

Mettez-y des faits qui ne changent pas d’un appel à l’autre : réponses aux questions fréquentes, détails d’un produit, leçon ou règles d’un jeu. Pour ce qui change, comme l’état d’une commande, utilisez un [outil serveur](/characters/tools/server-tools).

| | |
| --- | --- |
| Format | Texte brut ou Markdown |
| Un document | Jusqu’à 200 000 caractères |
| Un personnage | Jusqu’à 50 000 tokens pour l’ensemble de ses documents |

Des titres clairs et des réponses courtes aident le personnage à trouver la bonne partie.

## Créer un document {#create-a-document}

::sample faq-document

Enregistrez l’ID de la réponse. Il vous servira aux étapes suivantes.

## L’associer à un personnage {#link-it-to-a-character}

::sample avatar-set-documents

> [!WARNING] Cela remplace la liste
> Envoyez tous les documents que le personnage doit garder, jusqu’à 50 ID. Ceux que vous omettez sont dissociés.

## Lancer un appel {#start-a-call}

Vous n’avez rien d’autre à envoyer. Le personnage connaît déjà ses documents.

::sample session-with-documents

Posez-lui une question dont seule la documentation contient la réponse, pour vérifier que tout fonctionne.

## Modifier un document {#change-a-document}

Envoyez un nouveau nom, un nouveau texte ou les deux. Ce que vous omettez ne change pas.

::sample faq-document-update

Vous pouvez aussi faire tout cela dans le portail développeur, sur la page du personnage.
