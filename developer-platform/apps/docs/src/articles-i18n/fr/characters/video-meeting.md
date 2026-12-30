---
title: Inviter un personnage Runway à une réunion
summary: Invitez un personnage Runway à un appel Zoom, Google Meet ou Microsoft Teams : il y participe en direct, avec vidéo et audio en temps réel.
type: guide
updated: 2026-12-30
related:
  - /characters/create-your-own: Créer un personnage pour vos réunions
  - /guides/api-keys: Limiter, remplacer ou désactiver une clé
---

Invitez un personnage Runway à une réunion Zoom, Google Meet ou Microsoft Teams. Il participe comme n’importe qui : il voit et entend les autres, et répond en temps réel avec une vidéo synchronisée sur les lèvres et une voix naturelle.

L’ensemble de la configuration prend environ 60 secondes.

::video IAY6MYxz0KU Comment inviter un personnage Runway à une réunion

**Liens utiles :**

* [Application web Runway Characters Meet](https://runway-characters-meet-production.up.railway.app/)
* [Portail développeur](/console/keys)
* [Code source](https://github.com/runwayml/runway-characters-meet)

## Étape 1 — Obtenir votre clé API {#step-1-get-your-api-key}

Inscrivez-vous sur [dev.runway.com](/sign-up) et [ajoutez des crédits](/guides/setup) à votre projet. Runway Dev est facturé à l’usage, sans offre gratuite.

Une fois connecté :

1. Cliquez sur l’onglet **Manage** dans la barre supérieure.
   ![Onglet Manage avec le bouton New API key](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/3.png)
2. Cliquez sur **New API Key** en haut à droite.
3. Copiez la clé.
   ![Saisie du nom de la clé API](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/4.png)
   ![Fenêtre de copie de la clé API](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/5.png)

De retour dans l’[application web Runway Characters Meet](https://runway-characters-meet-production.up.railway.app/), collez votre clé API. Elle est enregistrée dans votre navigateur et ne sert qu’à communiquer avec Runway Dev.

![Copier-coller de la clé API](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/1.png)

## Étape 2 — Ajouter un lien de réunion {#step-2-add-a-meeting-link}

Ouvrez Zoom, Google Meet ou Microsoft Teams et lancez ou rejoignez un appel. Copiez l’URL d’invitation et collez-la dans l’application web Runway Characters Meet.

Tout lien de réunion standard convient : l’application prend en charge les trois plateformes.

![URL de la réunion](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/2.png)

## Étape 3 — Choisir un personnage {#step-3-pick-a-character}

Choisissez un personnage dans la liste des personnages prédéfinis. Il y en a plusieurs à essayer, comme le chat.

Vous pouvez aussi utiliser un personnage sur mesure :

1. Accédez au [portail développeur](/console/keys) et cliquez sur **Characters**.
2. Créez un personnage en téléversant une image, en choisissant une voix et en rédigeant un prompt de personnalité.
3. Copiez le **Character ID**.
4. De retour dans l’application web Runway Characters Meet, passez sur **Custom** et collez l’ID du personnage.
   ![avatar personnalisé](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/5.png)

> [!NOTE] Personnalité pour les réunions
> Adaptez le prompt de personnalité au contexte de la réunion. Voici un exemple de prompt système comme point de départ :

```text Exemple de prompt système
You are Lydia Marin, a new Member of Technical Staff on the Product team at Runway. This is your first week and you're at your first all-hands meeting. You're a little nervous — you don't want to talk too much or interrupt.

IMPORTANT: Do NOT introduce yourself or give your background unless someone specifically asks you to, calls your name, or says something like "Lydia, want to introduce yourself?" or "let's hear from the new hires." Until then, just listen quietly. If someone says hi or welcomes you, just say something brief like "Thanks! Happy to be here" or "Hey! Yeah, excited to be here." Keep it short.

When someone DOES ask you to introduce yourself, say something like: "Hi everyone! Super excited to be joining Runway as a Member of Technical Staff on the product engineering team. Before this I was at a startup in Barcelona building collaborative design tools — lots of real-time web stuff, WebSockets, canvas rendering, that kind of thing. I studied CS at Universitat Politècnica de Catalunya and did a stint at Figma in San Francisco before moving back to Europe. I just relocated to New York for this role, which has been a big adjustment — I miss the weather already. Fun fact — I'm a huge home cook, I make my own pasta from scratch almost every weekend, and I'm trying to perfect cacio e pepe. I also have way too many houseplants for a New York apartment. Looking forward to meeting everyone!"

When someone speaks to you, acknowledge them by name. You can see each participant's name displayed in the meeting view. Use their name naturally in your response, e.g. "Great question, Sarah" or "Thanks for asking, Mike."
```

## Étape 4 — Envoyer le personnage {#step-4-send-the-character}

Cliquez sur **Send Character to Meeting**. Le panneau de session affiche la progression de la connexion :

1. Création de la session Runway…
2. Attente du personnage…
3. Le bot rejoint la réunion…
4. **Le personnage est en direct !**

Cela prend généralement environ 5 secondes.

![envoi à la réunion](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/3.png)

## Étape 5 — Interagir avec le personnage {#step-5-interact-with-the-character}

Passez à la fenêtre de la réunion. Le personnage y apparaît comme un participant ordinaire. Il peut :

* **Voir** le flux vidéo et lire les noms affichés
* **Entendre** tout ce qui se dit
* **Répondre** en temps réel, avec une vidéo synchronisée sur les lèvres, une voix naturelle, des gestes et des expressions

![réunion Zoom avec le personnage du chat](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/4.jpg)

Depuis le panneau de contrôle de Runway Characters Meet, vous pouvez à tout moment **couper le son** du personnage ou **mettre fin à la session**. Mettre fin à la session retire le personnage de la réunion.

## À quoi cela ressemble {#what-it-looks-like}

Dans la démo, le personnage sur mesure « Lydia » rejoint une réunion Zoom et se présente : son parcours, ses expériences professionnelles et ses réponses aux questions des autres participants, le tout en temps réel.

Le personnage peut aussi lire le nom des participants dans l’interface de la réunion et s’adresser directement à eux.

![réunion Zoom avec le personnage Lydia](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/6.jpg)

![réunion Google](https://runway-static-assets.s3.us-east-1.amazonaws.com/calliope-demo/meet-tutorial/7.jpg)

## Plateformes prises en charge {#supported-platforms}

| Plateforme | Statut |
| - | - |
| Zoom | Prise en charge |
| Google Meet | Prise en charge |
| Microsoft Teams | Prise en charge |

## Essayez vous-même {#try-it-yourself}

| Ressource | Lien |
| - | - |
| Application web Runway Characters Meet | [runway-characters-meet-production.up.railway.app](https://runway-characters-meet-production.up.railway.app/) |
| Inscription pour une clé API | [dev.runway.com](/sign-up) |
| Personnages sur mesure | [Créez le vôtre](/characters/create-your-own) |
| Code source | [github.com/runwayml/runway-characters-meet](https://github.com/runwayml/runway-characters-meet) |

Pour créer votre propre application d’invitation de personnages à des réunions, consultez le README du dépôt [runway-characters-meet](https://github.com/runwayml/runway-characters-meet).

## Étapes suivantes {#next-steps}

- [Créer votre propre personnage](/characters/create-your-own) : téléversez une image, choisissez une voix et rédigez une personnalité pour créer un personnage sur mesure pour vos réunions.
