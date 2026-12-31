---
title: Quickstart
summary: Build a React app that video calls a Runway character in 5 minutes.
type: guide
updated: 2026-12-30
related:
  - /characters/create-your-own: Use your own character
  - /characters/integration: Add a call to an app you already have
---

In this tutorial, we will build a React web app that video calls a Runway character — in under 5 minutes.

::video IRxGEaap4Wc Quickstart tutorial

**Helpful links:**

* [Runway Dev account](/sign-up)
* [Runway avatar SDK template](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple)

## 1. Create a Runway Dev account

Create an account at [dev.runway.com](/sign-up).

![Runway Dev login page](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/1.png)

Once you log in, you will see a "Characters" tab at the top bar, and there are a few preset characters. We are going to video call the character called "Mina".

![Characters tab showing Mina character](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/2.png)

## 2. Create a new API key

Go to the **Manage** tab in the top bar, then click the **New API key** button in the top-right corner.

![Manage tab with New API key button](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/3.png)

Give your key a name and copy it to a safe location. Once you close the pop-up, the key value is not available again. You can always create a new key if needed.

![API key name input](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/4.png)

![API key copy dialog](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/5.png)

## 3. Add credits

Click on **Billing** in the left sidebar under the **Manage** tab, and add some credits to the account.

![Billing page](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/6.png)

![Adding credits](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/7.png)

## 4. Download the React app template

In your terminal, run this command to copy the [template](https://github.com/runwayml/avatars-sdk-react/tree/main/examples/nextjs-simple) into your local directory:

::sample start-from-a-characters-template--next-js

## 5. Install packages

Make sure you are using **Node.js 18+**, then install dependencies:

```bash Terminal
npm install
```

## 6. Set your API key

Copy the `.env.example` file as `.env`, and paste your API key:

::sample set-the-key-as-a-variable--env

## 7. Run the app

```bash Terminal
npm run dev
```

The server starts at [http://localhost:3000](http://localhost:3000/). Click on the Mina character to start a conversation.

![Character selection screen](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/8.png)

![Active video call](https://runway-static-assets.s3.us-east-1.amazonaws.com/devportal/avatars/quickstart/9.png)

## Troubleshooting

* **API key errors:**
  * Make sure you copy the entire API key correctly. The key begins with `key_` followed by 128 hex characters.
  * Make sure the key is currently active. Deactivated keys will be rejected.
* **No credits:** Make sure your Runway Dev account has credits before starting a call.

## Next steps

- [Create Your Own Characters](/characters/create-your-own): Create your own character from a single image — no training required.
