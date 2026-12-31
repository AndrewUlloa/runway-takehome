---
title: Dépannage
summary: Conseils de débogage pour les intégrations de Runway Avatars.
type: guide
updated: 2026-12-30
related:
  - /characters/tools/reference#troubleshooting: Quand un outil ne s’exécute pas
  - /errors/errors: La signification de chaque statut HTTP
  - /errors/task-failures: La signification de chaque code d’échec
---

## Conseils de débogage {#debugging-tips}

### Activer les journaux détaillés {#enable-verbose-logging}

Ajoutez des gestionnaires d’erreurs pour recueillir des informations détaillées :

::sample choose-what-the-call-shows--components-calls-tsx

### Vérifier l’état de la session {#check-session-state}

Utilisez le hook `useAvatarSession` pour surveiller l’état de la connexion :

::sample choose-what-the-call-shows--components-debuginfo-tsx

### Tester avec une configuration minimale {#test-with-minimal-setup}

Isolez les problèmes en testant avec la configuration la plus simple possible.

```bash React :
npx degit runwayml/avatars-sdk-react/examples/nextjs-simple test-app
cd test-app
npm install
# Add your API key to .env
npm run dev
```

```bash Sans React :
npx degit runwayml/avatars-sdk-react/examples/vanilla-js test-app
cd test-app
npm install
# Add your API key to .env
npm run dev
```

Consultez aussi [Vous n’utilisez pas React ?](/characters/integration#not-using-react) dans le guide d’intégration.

Si l’exemple fonctionne mais pas votre intégration, comparez les deux implémentations pour repérer les différences.

### Webcam, partage d’écran et autorisations {#webcam-screen-share-and-permissions}

La webcam et la capture d’écran exigent un [contexte sécurisé](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_Contexts) (HTTPS ou `localhost`). En HTTP simple (hors `localhost`), le navigateur peut ne pas proposer du tout la capture de la caméra ou de l’écran.

Pour les options des composants et des exemples, consultez la section [Webcam & Screen Sharing](https://github.com/runwayml/avatars-sdk-react/blob/main/README.md#webcam--screen-sharing) du README du SDK React et le [guide d’intégration](/characters/integration#webcam-and-screen-sharing).

## Obtenir de l’aide {#getting-help}

| Ressource | Description |
| - | - |
| [Portail développeur](/console/keys) | Gérer les avatars, consulter les journaux, accéder au tableau de bord |
| [Dépôt du SDK](https://github.com/runwayml/avatars-sdk-react) | Signaler des bugs, voir des exemples, consulter les versions |
| Assistance du compte | Contactez votre responsable de compte Runway |

Lorsque vous signalez un problème, indiquez :

* Le navigateur et sa version
* La version du SDK (`npm list @runwayml/avatars-react` ou `npm list @runwayml/avatars`)
* Les messages d’erreur de la console du navigateur
* L’ID de session (si disponible)
* Les étapes pour reproduire le problème
