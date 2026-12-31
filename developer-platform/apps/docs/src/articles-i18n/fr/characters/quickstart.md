---
title: Démarrage rapide
summary: Créez en 5 minutes une application React qui appelle un personnage Runway en vidéo.
type: guide
updated: 2026-12-30
related:
  - /characters/create-your-own: Utiliser votre propre personnage
  - /characters/integration: Ajouter un appel à une application existante
---

Dans ce tutoriel, nous allons créer une application web React qui appelle un personnage Runway en vidéo, en moins de 5 minutes.

::video IRxGEaap4Wc Tutoriel de démarrage rapide

**Liens utiles :**

* [Compte Runway Dev](/sign-up)
* [Modèle du SDK d’avatars Runway](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple)

## 1. Créer un compte Runway Dev {#1-create-a-runway-dev-account}

Créez un compte sur [dev.runway.com](/sign-up).

![Page de connexion de Runway Dev](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/1.png)

Une fois connecté, vous verrez un onglet « Characters » dans la barre supérieure, avec quelques personnages prédéfinis. Nous allons appeler en vidéo le personnage « Mina ».

![Onglet Characters avec le personnage Mina](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/2.png)

## 2. Créer une clé API {#2-create-a-new-api-key}

Ouvrez l’onglet **Manage** dans la barre supérieure, puis cliquez sur le bouton **New API key** en haut à droite.

![Onglet Manage avec le bouton New API key](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/3.png)

Donnez un nom à votre clé et copiez-la en lieu sûr. Une fois la fenêtre fermée, sa valeur n’est plus accessible. Vous pouvez toujours créer une nouvelle clé au besoin.

![Saisie du nom de la clé API](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/4.png)

![Fenêtre de copie de la clé API](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/5.png)

## 3. Ajouter des crédits {#3-add-credits}

Dans l’onglet **Manage**, cliquez sur **Billing** dans la barre latérale gauche et ajoutez des crédits au compte.

![Page Billing](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/6.png)

![Ajout de crédits](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/7.png)

## 4. Télécharger le modèle d’application React {#4-download-the-react-app-template}

Dans votre terminal, exécutez cette commande pour copier le [modèle](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple) dans votre répertoire local :

::sample start-from-a-characters-template--next-js

## 5. Installer les packages {#5-install-packages}

Vérifiez que vous utilisez **Node.js 18+**, puis installez les dépendances :

```bash Terminal
npm install
```

## 6. Définir votre clé API {#6-set-your-api-key}

Copiez le fichier `.env.example` sous le nom `.env` et collez-y votre clé API :

::sample set-the-key-as-a-variable--env

## 7. Lancer l’application {#7-run-the-app}

```bash Terminal
npm run dev
```

Le serveur démarre sur [http://localhost:3000](http://localhost:3000/). Cliquez sur le personnage Mina pour lancer une conversation.

![Écran de sélection du personnage](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/8.png)

![Appel vidéo en cours](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/9.png)

## Dépannage {#troubleshooting}

* **Erreurs de clé API :**
  * Vérifiez que vous avez copié la clé API en entier. Elle commence par `key_`, suivi de 128 caractères hexadécimaux.
  * Vérifiez que la clé est active. Les clés désactivées sont refusées.
* **Pas de crédits :** vérifiez que votre compte Runway Dev dispose de crédits avant de lancer un appel.

## Étapes suivantes {#next-steps}

- [Créer vos propres personnages](/characters/create-your-own) : créez votre propre personnage à partir d’une seule image, sans entraînement.
