---
title: Widget intégré
summary: Ajoutez un personnage Runway à n’importe quel site avec une seule balise script : sans serveur, sans clé API côté client, sans React.
type: guide
updated: 2026-12-30
related:
  - /characters/integration: Créer plutôt votre propre appel
  - /characters/create-your-own: Créer d’abord le personnage
---

Le widget intégré est la façon la plus simple de placer un personnage Runway sur votre site. Ajoutez une seule balise script à votre HTML et vos visiteurs peuvent lancer une conversation vidéo : sans backend, sans React, sans gestion de clé API côté client.

::video k-a7wBVYQrw Intégrer un personnage à votre site

**Liens utiles :**

* [Portail développeur](/console/keys)

## Quand utiliser le widget {#when-to-use-the-widget}

| | Widget | [React SDK](/characters/integration) |
| - | - | - |
| **Configuration** | Une balise script | Route serveur + React |
| **Serveur requis** | Non | Oui |
| **Personnalisation** | Réglages dans le portail | Contrôle total par programmation |
| **Idéal pour** | Pages marketing et d’assistance | Applications sur mesure, intégrations |

Utilisez le widget pour l’intégration la plus simple. Utilisez le [SDK React](/characters/integration) si vous avez besoin d’un contrôle total sur l’interface et le cycle de vie des sessions.

> [!NOTE] Accès public
> Le widget s’exécute entièrement dans le navigateur, sans clé API côté serveur. La **liste des domaines autorisés** est la principale barrière de sécurité. N’activez le widget que pour les personnages destinés à être accessibles au public.

## Configuration {#setup}

### 1. Ouvrir votre personnage {#1-open-your-character}

Accédez au [portail développeur](/console/keys) et cliquez sur le personnage à intégrer.

![Page de détail d’un personnage dans le portail développeur](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/widget/1-character-detail.webp)

### 2. Configurer l’onglet Embed {#2-configure-the-embed-tab}

Accédez à l’onglet **Embed**. Ajoutez au moins une origine autorisée (par exemple `http://localhost:3000` pour le développement local), puis ajustez les limites et le style selon votre site. Consultez [Configuration](#configuration) ci-dessous pour le détail de chaque réglage.

![Onglet Embed avec le code d’intégration, les origines autorisées et les réglages de l’interface](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/widget/2-embed-tab-top.webp)

### 3. Prévisualiser et copier le code d’intégration {#3-preview-and-copy-the-embed-code}

Vérifiez vos modifications avec **Preview**, puis copiez la balise script affichée en haut de la page.

![Aperçu du widget avec le lanceur visible en bas à droite](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/widget/5-preview.webp)

### 4. Ajouter la balise script à votre site {#4-add-the-script-tag-to-your-site}

Collez l’extrait dans le HTML de votre site, avant la balise fermante `</body>` :

::sample add-the-widget-to-a-site--widget-html

C’est tout : rechargez la page et le lanceur du widget apparaît dans le coin. Vos visiteurs peuvent cliquer dessus pour lancer une conversation avec votre personnage.

## Configuration {#configuration}

Toute la configuration se gère dans l’onglet **Embed** du portail développeur.

### Origines autorisées {#allowed-origins}

Le widget ne se charge que sur les origines que vous autorisez explicitement. Ajoutez votre domaine de production (et vos domaines de préproduction ou d’aperçu) dans la section **Allowed origins**.

Les requêtes provenant d’origines non répertoriées sont refusées.

### Limites {#limits}

| Réglage | Description |
| - | - |
| **Max Duration** | Durée maximale d’une session en secondes (par défaut : 120) |
| **Max Daily** | Nombre maximal d’appels par jour |

### Interface {#interface}

Personnalisez l’apparence du widget selon votre marque :

* **Icon** — utilisez l’icône par défaut ou téléversez une image
* **Label** — affichez ou non un libellé à côté de l’icône (par exemple « Besoin d’aide ? »)
* **Colors** — définissez la couleur de l’icône et du libellé, la couleur de fond et les couleurs du CTA
* **CTA copy** — personnalisez le texte d’appel à l’action (par exemple « Posez vos questions »)
* **Layout** — choisissez entre la vue compacte et la vue étendue, et si le widget démarre étendu
* **Video call** — choisissez entre la forme ronde et l’appel vidéo complet
* **Placement** — positionnez le widget (par exemple en bas à droite)

### Options {#options}

* **Share screen automatically** — si l’option est activée, l’écran du visiteur est automatiquement partagé avec le personnage au début de l’appel

## Dépannage {#troubleshooting}

* **Le widget ne se charge pas :** vérifiez que l’origine de la page figure dans la liste **Allowed origins**. Elle doit correspondre exactement, protocole et port compris.
* **Emplacement de la balise script :** la balise `<script>` doit précéder la balise fermante `</body>` pour que le contenu de la page se charge en premier.
* **Pas de crédits :** votre compte Runway Dev doit disposer de crédits pour que les visiteurs puissent lancer un appel.

### Étapes suivantes {#next-steps}

- [Créer votre intégration](/characters/integration) : pour un contrôle total sur l’interface et le cycle de vie des sessions, créez une intégration sur mesure avec le SDK React.
