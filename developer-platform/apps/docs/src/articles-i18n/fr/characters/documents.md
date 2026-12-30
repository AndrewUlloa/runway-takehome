---
title: Base de connaissances
summary: Donnez à vos avatars des connaissances spécialisées grâce aux documents. Téléversez des contenus qu’ils pourront consulter pendant les conversations.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/server-tools: Chercher des informations qui changent
  - /characters/concepts#per-call-overrides: Lui parler d’une personne en particulier
---

L’API Documents donne à vos avatars accès à des connaissances spécialisées. Téléversez des contenus que votre avatar pourra consulter pendant les conversations pour donner des réponses exactes et en contexte.

> [!NOTE] Limite de tokens
> Chaque avatar prend en charge jusqu’à 50 000 tokens de connaissances. Nous prévoyons d’augmenter cette limite.

## Pourquoi utiliser une base de connaissances {#why-use-a-knowledge-base}

Une base de connaissances aide votre avatar à rester dans le sujet et à donner des informations exactes. Usages courants :

* **Support client** : FAQ, informations produit, politiques de l’entreprise
* **Quiz et jeux** : banques de questions, bonnes réponses, règles de score
* **Éducation** : supports de cours, contenus de référence, objectifs pédagogiques
* **Expériences de marque** : charte de marque, messages, détails des produits

## Contenus pris en charge {#supported-content}

| Format | Description |
| - | - |
| Texte brut | Contenu textuel sans mise en forme |
| Markdown | Contenu structuré avec titres et mise en forme |

D’autres formats sont prévus dans de futures versions.

## Ajouter des connaissances à un avatar {#adding-knowledge-to-an-avatar}

Le principe : créer un document, puis l’associer à votre avatar.

### 1. Créer un document {#1-create-a-document}

::sample faq-document

### 2. Mettre à jour un document {#2-update-a-document}

La méthode `update` permet de modifier le nom d’un document, son contenu, ou les deux.

::sample faq-document-update

Les deux champs sont facultatifs : n’indiquez que ceux à modifier.

### 3. Associer le document à votre avatar {#3-link-the-document-to-your-avatar}

Mettez à jour votre avatar pour y joindre le document. Cela remplace tous les documents déjà joints.

::sample avatar-set-documents

### 4. Démarrer une session {#4-start-a-session}

L’avatar a désormais accès aux connaissances pendant les conversations. Démarrez une session comme d’habitude :

::sample session-with-documents

Vous pouvez aussi gérer les documents dans le [portail développeur](/console/keys). Consultez la [référence de l’API](/api) pour tous les points de terminaison disponibles.
