---
title: Partage d’écran et flux de la caméra
summary: Partagez votre webcam ou votre écran avec un personnage Runway pour qu’il voie ce qui est à l’image et y réagisse en temps réel.
type: guide
updated: 2026-12-30
related:
  - /characters/integration: Configurer d’abord l’appel
  - /characters/troubleshooting: Quand le navigateur ne demande rien
---

Runway Characters peut recevoir en direct une **webcam** ou un **partage d’écran** depuis votre application. Le personnage voit ce flux pendant la session, comprend ce qui est visible et réagit en temps réel avec Runway Dev : idéal pour les démos, le tutorat, les jeux et les retours sur des créations.

L’aperçu ci-dessous montre Runway Characters en temps réel, y compris la vision de la webcam et de l’écran partagé de l’utilisateur.

::video xr0dtsaqxik Runway Characters — démo de la webcam et du partage d’écran

Avec le SDK React (`@runwayml/avatars-react`), la webcam et le partage d’écran sont intégrés à `AvatarCall`, `ControlBar` et aux composants associés. Pour la liste complète des props, des hooks (comme `useLocalMedia`) et des cas particuliers, consultez [**Webcam & screen sharing** dans le README du SDK React](https://github.com/runwayml/avatars-sdk-react#webcam--screen-sharing).

## Webcam et partage d’écran {#webcam-and-screen-sharing}

Le partage vidéo ouvre la voie à des usages visuels : reconnaître des objets sur un bureau, animer un quiz avec de vraies cartes ([exemple](https://x.com/technofantasyy/status/2031124673552097412)), se faire guider pendant une partie ([exemple](https://x.com/iamneubert/status/2031160102452081046)), parcourir des diapositives ou demander un avis sur une mise en page dans votre outil de design.

> [!NOTE] Compatibilité
> La webcam et le partage d’écran fonctionnent avec les personnages **prédéfinis** et les personnages **sur mesure** dotés d’une **voix prédéfinie**. Les personnages sur mesure dotés d’une **voix personnalisée** ne les prennent pas en charge.

## Webcam {#webcam}

Avec l’interface par défaut, la webcam est activée d’office. La prop `video` détermine si la caméra démarre à la connexion de la session ; `<UserVideo>` affiche l’aperçu local.

```tsx Webcam activée (disposition par défaut)
<AvatarCall avatarId="music-superstar" connectUrl="/api/avatar/connect">
  <AvatarVideo />
  <UserVideo />
  <ControlBar />
</AvatarCall>
```

Pour rejoindre l’appel sans envoyer de vidéo, définissez `video={false}` :

```tsx Désactiver la webcam à la connexion
<AvatarCall avatarId="music-superstar" connectUrl="/api/avatar/connect" video={false} />
```

## Partage d’écran {#screen-sharing}

Passez `showScreenShare` à `ControlBar` pour que les utilisateurs puissent lancer le partage depuis les commandes intégrées, et ajoutez `<ScreenShareVideo>` pour afficher le contenu partagé dans votre mise en page.

```tsx Commande et aperçu du partage d’écran
<AvatarCall avatarId="music-superstar" connectUrl="/api/avatar/connect">
  <AvatarVideo />
  <ScreenShareVideo />
  <ControlBar showScreenShare />
</AvatarCall>
```

Pendant le partage, la `ControlBar` par défaut affiche une bannière avec un bouton **Stop**.

### Lancer le partage avant la connexion de la session {#start-sharing-before-the-session-connects}

Pour que le navigateur demande l’autorisation de partage **avant** la connexion de l’appel, capturez d’abord un `MediaStream` et passez-le dans `initialScreenStream` :

::sample choose-what-the-call-shows--components-screensharecall-tsx

Pour activer ou désactiver par programmation la caméra, le micro ou le partage d’écran pendant une session, utilisez le hook `useLocalMedia`, documenté dans la [même section du README](https://github.com/runwayml/avatars-sdk-react#webcam--screen-sharing).

## Étapes suivantes {#next-steps}

- [Créer votre intégration](/characters/integration) : création de session, routes serveur et intégration d’AvatarCall dans une vraie application.
- [SDK React sur GitHub](https://github.com/runwayml/avatars-sdk-react) : exemples, référence des hooks et journal des modifications de @runwayml/avatars-react.
