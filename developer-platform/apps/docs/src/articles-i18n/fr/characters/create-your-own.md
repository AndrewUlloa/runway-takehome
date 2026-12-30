---
title: Créer vos propres personnages
summary: Créez votre propre personnage Runway avec une seule image et appelez-le en vidéo en 5 minutes.
type: guide
updated: 2026-12-30
related:
  - /characters/custom-voice: Lui donner sa propre voix
  - /characters/documents: Lui apprendre votre produit
  - /characters/concepts#creating-a-character: Faire la même chose en code
---

Dans ce tutoriel, nous allons créer notre propre personnage et l’appeler en vidéo dans une application React.

Une seule image du personnage suffit, et vous pouvez l’appeler immédiatement, sans entraînement.

::video mXsi2ViqWP0 Tutoriel : créer vos propres personnages

**Liens utiles :**

* [Compte Runway Dev](/sign-up)
* [Modèle du SDK d’avatars Runway](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple)

## 1. Créer un compte Runway Dev {#1-create-a-runway-dev-account}

Créez un compte sur [dev.runway.com](/sign-up).

![Page de connexion de Runway Dev](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/1.png)

Une fois connecté, vous verrez un onglet « Characters » dans la barre supérieure.

## 2. Créer votre propre personnage {#2-create-your-own-character}

Cliquez sur le bouton « Create a Character ».

![Onglet Characters avec le bouton Create a Character](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/2.png)

![Formulaire de création d’avatar](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/10.png)

### 2-1. Téléverser une image du personnage {#2-1-upload-a-character-image}

Voici quelques conseils pour bien choisir l’image :

* Utilisez une photo de face, de haute qualité et bien éclairée
* Veillez à ce que le visage soit bien visible et centré
* Évitez les images avec plusieurs personnes ou des éléments gênants
* Recommandé : format 16:9

![Téléversement de l’image du personnage](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/11.png)

### 2-2. Choisir une voix {#2-2-choose-a-voice}

Cliquez sur le bouton de lecture pour écouter chaque voix, puis sélectionnez celle qui vous plaît. Vous pouvez aussi personnaliser la voix.

### 2-3. Saisir les instructions {#2-3-input-instructions}

Saisissez les « Instructions » de votre personnage. Par exemple : « Tu t’appelles xxx, tu travailles au support client d’une entreprise nommée xxx. Tu aides les utilisateurs à répondre à leurs questions. »

![Saisie des instructions](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/12.png)

### 2-4. Saisir un script de départ (facultatif) {#2-4-input-a-starting-script-optional}

Si vous souhaitez que votre personnage dise quelque chose au début de chaque conversation, saisissez un « Starting script ». Par exemple : « Bonjour, je m’appelle xxx, comment puis-je vous aider ? »

> [!NOTE] Personnalisation par appel
> Les instructions et le script de départ définis ici deviennent les valeurs par défaut de chaque session. Vous pouvez les remplacer à chaque appel pour ajouter un contexte propre à l’utilisateur, comme son nom ou les détails de son compte. Consultez [Personnalisation par appel](/characters/concepts#per-call-overrides).

### 2-5. Téléverser des connaissances (facultatif) {#2-5-upload-knowledge-optional}

Si votre personnage doit connaître des textes plus longs, vous pouvez y téléverser un fichier `.txt`. Par exemple, un fichier `.txt` contenant les informations produit qu’il doit connaître.

### 2-6. Créer le personnage {#2-6-create-the-character}

Cliquez sur « Create Character ».

La page du personnage s’affiche : copiez l’« Avatar ID ». C’est un UUID de 32 chiffres hexadécimaux (par exemple `8be4df61-93ca-11d2-aa0d-00e098032b8c`).

![Page du personnage affichant l’Avatar ID](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/13.png)

## 3. Utiliser le personnage dans votre application React {#3-use-the-custom-character-in-your-react-app}

Si ce n’est pas déjà fait, consultez le [tutoriel de démarrage rapide](/characters/quickstart) ou le [modèle d’application React](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple), et suivez les instructions du README pour lancer l’application.

Une fois l’application lancée, modifiez le code à deux endroits :

**1.** Dans `my-avatar-app/app/page.tsx`, remplacez l’`id` de `MY_AVATAR` par l’ID de l’avatar que vous venez de créer. Vous pouvez aussi modifier `name` ou `imageUrl`.

::sample add-a-character-to-a-next-js-app--lib-my-avatar-ts

**2.** Dans `my-avatar-app/app/api/avatar/connect/route.ts`, remplacez le type d’avatar par `"custom"`.

```ts TypeScript
const avatar = { type: "custom" as const, avatarId: avatarId };
```

Relancez l’application : votre personnage apparaît sur la page et vous pouvez commencer à converser avec lui.

![Personnage sur mesure dans l’application](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/14.png)

![Appel vidéo en cours avec le personnage sur mesure](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/15.png)

C’est tout ! Les personnages sur mesure ont d’innombrables applications, et nous avons hâte de voir les vôtres. Pour toute question, contactez l’[assistance Runway](https://help.runwayml.com/hc/en-us/requests/new).

## Étapes suivantes {#next-steps}

- [Ajouter des connaissances à votre personnage](/characters/documents) : téléversez des documents pour lui donner une expertise dans un domaine.
