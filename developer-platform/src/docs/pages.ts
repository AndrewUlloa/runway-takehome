// Every page a reader or an assistant should find. The /components page is for
// design review, so it isn't listed.

import { MODELS, USD_PER_CREDIT } from "../sim/request";
import { MINIMUM_PURCHASE_CREDITS, TRIAL_CREDITS } from "../sim/store";
import { dollars } from "./format";
import { ROUTES } from "./links";
import { LANGS, type Lang, localPath } from "./locales";
import { link, markdownPage } from "./markdown";
import { quickstart, UPDATED } from "./quickstart";

export interface Page {
  path: string;
  lang: Lang;
  /** This page in each language, itself included. */
  versions: readonly { lang: Lang; path: string }[];
  title: string;
  /** One line for llms.txt. */
  summary: string;
  updated: string;
  schema: "TechArticle" | "WebPage";
  /** The link image, named in imagery/pages.json, and what its alt text says. */
  art: { file: string; alt: Partial<Record<Lang, string>> & { en: string } };
  markdown: string;
}

const page = (
  entry: Omit<Page, "lang" | "versions" | "updated" | "schema" | "markdown"> & {
    related: readonly string[];
    body: string;
  },
): Page => {
  const { related, body, ...rest } = entry;
  return {
    ...rest,
    lang: "en",
    versions: [{ lang: "en", path: entry.path }],
    updated: UPDATED,
    schema: "WebPage",
    markdown: markdownPage({
      title: entry.title,
      description: entry.summary,
      path: entry.path,
      updated: UPDATED,
      related,
      body,
    }),
  };
};

const minimum = dollars(MINIMUM_PURCHASE_CREDITS * USD_PER_CREDIT);

const MODEL_ROWS = [
  [
    MODELS.gen4_image.name,
    "gen4_image",
    MODELS.gen4_image.endpoint,
    `${MODELS.gen4_image.credits} an image at 720p`,
  ],
  [
    MODELS["gen4.5"].name,
    "gen4.5",
    MODELS["gen4.5"].endpoint,
    `${MODELS["gen4.5"].creditsPerSecond} a second`,
  ],
  [
    MODELS.aleph2.name,
    "aleph2",
    MODELS.aleph2.endpoint,
    `${MODELS.aleph2.creditsPerSecond} a second, ${MODELS.aleph2.minimumCredits} at least`,
  ],
]
  .map(
    ([name, id, endpoint, price]) =>
      `| ${name} | \`${id}\` | \`POST /v1/${endpoint}\` | ${price} |`,
  )
  .join("\n");

const versions = LANGS.map((lang) => ({
  lang,
  path: localPath(ROUTES.quickstart, lang),
}));

const QUICKSTARTS = versions.map(({ lang, path }): Page => {
  const { title, description, markdown } = quickstart(lang);
  return {
    path,
    lang,
    versions,
    title,
    summary: description,
    updated: UPDATED,
    schema: "TechArticle",
    art: {
      file: "guides-quickstart",
      alt: {
        en: "Make your first video. Quickstart. Runway Dev",
        ja: "最初の動画を作る. クイックスタート. Runway Dev",
        ko: "첫 번째 동영상 만들기. 빠른 시작. Runway Dev",
        fr: "Créez votre première vidéo. Démarrage rapide. Runway Dev",
        "pt-br": "Crie seu primeiro vídeo. Início rápido. Runway Dev",
      },
    },
    markdown,
  };
});

export const PAGES: readonly Page[] = [
  ...QUICKSTARTS,
  page({
    path: ROUTES.signUp,
    title: "Create your account",
    summary:
      "Create an account and name your first project, which holds its own keys, usage and settings.",
    art: {
      file: "guides-setup",
      alt: { en: "Create your account. Guide. Runway Dev" },
    },
    related: [ROUTES.credits, ROUTES.keys, ROUTES.quickstart],
    body: `
An account needs an email address and one project. A project holds its own API keys, usage and settings.

1. Continue with Google or Apple, or use an email address and password.
2. If you used email, enter the 8-digit code. It works for 10 minutes.
3. Name your first project. You can rename it later.

You review the API terms before your first run, key or purchase, not when you sign up.

This demo fills in sample details and never accepts real ones.

Next: ${link("add credits", ROUTES.credits)}, then ${link("create an API key", ROUTES.keys)}.
`,
  }),
  page({
    path: ROUTES.credits,
    title: "Add credits",
    summary: `Credits pay for API calls. One credit costs $0.01 and the smallest purchase is ${minimum}.`,
    art: {
      file: "console",
      alt: {
        en: "Keys, usage and billing. Console. Runway Dev",
        ja: "APIキー、使用量、お支払い. コンソール. Runway Dev",
        ko: "API 키, 사용량 및 결제. 콘솔. Runway Dev",
        fr: "Clés, consommation et facturation. Console. Runway Dev",
        "pt-br": "Chaves, uso e cobrança. Console. Runway Dev",
      },
    },
    related: [ROUTES.keys, ROUTES.quickstart],
    body: `
One credit costs $0.01. The smallest purchase is ${minimum}, which buys 1,000 credits. An API call fails until the account has paid credits, even with a valid key.

| Model | Model ID | Endpoint | Credits |
| --- | --- | --- | --- |
${MODEL_ROWS}

Free playground credits do not work with the API.

The payment form in this demo uses sample cards and charges nothing.

Next: ${link("create an API key", ROUTES.keys)}.
`,
  }),
  page({
    path: ROUTES.keys,
    title: "API keys",
    summary:
      "Create, check and disable API keys. You see each full key once, when you create it.",
    art: {
      file: "guides-api-keys",
      alt: { en: "API keys. Guide. Runway Dev" },
    },
    related: [ROUTES.credits, ROUTES.quickstart],
    body: `
You see the full key once, when you create it. Save it in a password manager, then store it on your server as \`RUNWAYML_API_SECRET\`.

- **Environment:** each key works in one of development, staging or production.
- **Expiry:** never, 30, 60 or 90 days, or a date you pick.
- **Disabling:** this is final. Create a new key instead.

A request with a missing, mistyped or disabled key returns \`401 Unauthorized\`.

Environments and expiry dates are proposals in this concept. The keys here are samples and cannot sign in to Runway.

Next: ${link("make your first video", ROUTES.quickstart)}.
`,
  }),
  page({
    path: ROUTES.playground,
    title: "Playground",
    summary:
      "Try a prompt, see its price and copy the same request as code. No key needed.",
    art: {
      file: "playground",
      alt: {
        en: "Try every model in one place. Playground. Runway Dev",
        ja: "すべてのモデルを一か所で試す. プレイグラウンド. Runway Dev",
        ko: "모든 모델을 한곳에서 사용해 보기. 플레이그라운드. Runway Dev",
        fr: "Essayez tous les modèles au même endroit. Playground. Runway Dev",
        "pt-br":
          "Teste todos os modelos em um só lugar. Playground. Runway Dev",
      },
    },
    related: [ROUTES.quickstart, ROUTES.credits],
    body: `
The playground runs a prompt without a key or code. It shows the price before you run, then gives you the same request for the command line, Python, TypeScript, JavaScript, Go and cURL.

It has two starting points:

- **Create a still** makes an image with Gen-4 Image, for ${MODELS.gen4_image.credits} credits.
- **Swap an object** edits a clip with Aleph 2.0, for ${MODELS.aleph2.creditsPerSecond} credits a second.

A new account gets ${TRIAL_CREDITS} trial credits. That amount is a proposal in this concept, not a Runway offer. Trial credits work only here, not with the API.

Runs in this demo are simulated and return sample results.

Next: ${link("make the same call from code", ROUTES.quickstart)}.
`,
  }),
];

export const findPage = (path: string) => {
  const clean = path.replace(/\/$/, "");
  return PAGES.find((entry) => entry.path === clean);
};
