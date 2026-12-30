// Every page a reader or an assistant should find. The /components page is for
// design review, so it isn't listed.

import { MODELS } from "../sim/request";
import { TRIAL_CREDITS } from "../sim/store";
import { ROUTES } from "./links";
import { LANGS, type Lang, localPath } from "./locales";
import { link, markdownPage } from "./markdown";
import { quickstart, UPDATED } from "./quickstart";
import { type Translate, translator } from "./translate";

export interface Page {
  path: string;
  lang: Lang;
  /** This page in each language, itself included. */
  versions: readonly { lang: Lang; path: string }[];
  title: string;
  /** For search results and link previews. */
  description: string;
  /** One line for llms.txt. */
  summary: string;
  updated: string;
  schema: "TechArticle" | "WebPage";
  /** The link image, named in imagery/pages.json, and what its alt text says. */
  art: { file: string; alt: Partial<Record<Lang, string>> & { en: string } };
  markdown: string;
}

const versionsOf = (path: string, langs: readonly Lang[] = LANGS) =>
  langs.map((lang) => ({ lang, path: localPath(path, lang) }));

interface Entry extends Pick<Page, "path" | "title" | "summary" | "art"> {
  /** For search results and link previews. Translated pages also use it in
   * place of the summary. */
  description: string;
  related: readonly string[];
  /** Left out when the page is in every language. A page whose translations
   * aren't approved yet is ["en"]. */
  langs?: readonly Lang[];
  /** Each {link} in a text goes to the next address after it. */
  body: (t: Translate, linked: Linked, colon: string) => string;
}
type Linked = (text: string, ...paths: string[]) => string;

/** One page in each of its languages. */
const page = ({ path, related, langs, body, ...entry }: Entry): Page[] => {
  const versions = versionsOf(path, langs);
  return versions.map((version): Page => {
    const { lang } = version;
    const t = translator(lang);
    const title = t(entry.title);
    const description = t(entry.description);
    const summary = lang === "en" ? entry.summary : description;
    const linked: Linked = (text, ...paths) => {
      let next = 0;
      return t(text).replace(/\[([^\]]+)\]/g, (_, label) =>
        link(label, localPath(paths[next++], lang)),
      );
    };
    return {
      ...version,
      versions,
      title,
      description,
      summary,
      art: entry.art,
      updated: UPDATED,
      schema: "WebPage",
      markdown: markdownPage({
        title,
        description: summary,
        path: version.path,
        updated: UPDATED,
        related: related.map((to) => localPath(to, lang)),
        body: body(t, linked, lang === "fr" ? "\u00a0:" : ":"),
      }),
    };
  });
};

const MODEL_ROWS = [
  { model: MODELS.gen4_image, id: "gen4_image", price: "5 an image at 720p" },
  { model: MODELS["gen4.5"], id: "gen4.5", price: "12 a second" },
  { model: MODELS.aleph2, id: "aleph2", price: "28 a second, 56 at least" },
];

const versions = versionsOf(ROUTES.quickstart);
const QUICKSTARTS = versions.map(({ lang, path }): Page => {
  const { title, description, markdown } = quickstart(lang);
  return {
    path,
    lang,
    versions,
    title,
    description,
    summary: description,
    updated: UPDATED,
    schema: "TechArticle",
    art: {
      file: "guides-quickstart",
      alt: {
        en: "Make your first video. Quickstart. Runway Dev",
        ja: "最初の動画を作る. クイックスタート. Runway Dev",
        ko: "첫 번째 동영상 만들기. 빠른 시작. Runway Dev",
        fr: "Créez votre première vidéo. Guide de démarrage. Runway Dev",
        "pt-br": "Crie seu primeiro vídeo. Guia rápido. Runway Dev",
      },
    },
    markdown,
  };
});

export const PAGES: readonly Page[] = [
  ...QUICKSTARTS,
  ...page({
    path: ROUTES.signUp,
    title: "Create your account",
    summary:
      "Create an account and name your first project, which holds its own keys, usage and settings.",
    description: "Create a sample account for this demo.",
    art: {
      file: "guides-setup",
      alt: { en: "Create your account. Guide. Runway Dev" },
    },
    related: [ROUTES.credits, ROUTES.keys, ROUTES.quickstart],
    body: (t, linked) => `
${t("An account needs an email address and one project. A project holds its own API keys, usage and settings.")}

1. ${t("Continue with Google or Apple, or use an email address and password.")}
2. ${t("If you used email, enter the 8-digit code. It works for 10 minutes.")}
3. ${t("Name your first project. You can rename it later.")}

${t("You review the API terms before your first run, key or purchase, not when you sign up.")}

${t("This demo fills in sample details and never accepts real ones.")}

${linked("Next: [add credits], then [create an API key].", ROUTES.credits, ROUTES.keys)}
`,
  }),
  ...page({
    path: ROUTES.credits,
    title: "Add credits",
    summary:
      "Credits pay for API calls. One credit costs $0.01 and the smallest purchase is $10.",
    description: "Add simulated credits with a sample card.",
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
    body: (t, linked) => `
${t("One credit costs $0.01. The smallest purchase is $10, which buys 1,000 credits. An API call fails until the account has paid credits, even with a valid key.")}

| ${[t("Model"), t("Model ID"), t("Endpoint"), t("Credits")].join(" | ")} |
| --- | --- | --- | --- |
${MODEL_ROWS.map(
  ({ model, id, price }) =>
    `| ${model.name} | \`${id}\` | \`POST /v1/${model.endpoint}\` | ${t(price)} |`,
).join("\n")}

${t("Free playground credits do not work with the API.")}

${t("The payment form in this demo uses sample cards and charges nothing.")}

${linked("Next: [create an API key].", ROUTES.keys)}
`,
  }),
  ...page({
    path: ROUTES.keys,
    title: "API keys",
    summary:
      "Create, check and disable API keys. You see each full key once, when you create it.",
    description: "Create a sample API key and check that it works.",
    art: {
      file: "guides-api-keys",
      alt: { en: "API keys. Guide. Runway Dev" },
    },
    related: [ROUTES.credits, ROUTES.quickstart],
    body: (t, linked, colon) => `
${t("You see the full key once, when you create it. Save it in a password manager, then store it on your server as `RUNWAYML_API_SECRET`.")}

- **${t("Environment")}${colon}** ${t("each key works in one of development, staging or production.")}
- **${t("Expiry")}${colon}** ${t("never, 30, 60 or 90 days, or a date you pick.")}
- **${t("Disabling")}${colon}** ${t("this is final. Create a new key instead.")}

${t("A request with a missing, mistyped or disabled key returns `401 Unauthorized`.")}

${t("Environments and expiry dates are proposals in this concept. The keys here are samples and cannot sign in to Runway.")}

${linked("Next: [make your first video].", ROUTES.quickstart)}
`,
  }),
  ...page({
    path: ROUTES.playground,
    title: "Playground",
    summary:
      "Try a prompt, see its price and copy the same request as code. No key needed.",
    description:
      "Try a prompt, see its price and copy the request as code. Runs are simulated.",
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
    body: (t, linked) => `
${t("The playground runs a prompt without a key or code. It shows the price before you run, then gives you the same request for the command line, Python, TypeScript, JavaScript, Go and cURL.")}

${t("It has two starting points:")}

- ${t("**Create a still** makes an image with Gen-4 Image, for {count} credits.", { count: `${MODELS.gen4_image.credits}` })}
- ${t("**Swap an object** edits a clip with Aleph 2.0, for {count} credits a second.", { count: `${MODELS.aleph2.creditsPerSecond}` })}

${t("A new account gets {count} trial credits. That amount is a proposal in this concept, not a Runway offer. Trial credits work only here, not with the API.", { count: `${TRIAL_CREDITS}` })}

${t("Runs in this demo are simulated and return sample results.")}

${linked("Next: [make the same call from code].", ROUTES.quickstart)}
`,
  }),
];

export const findPage = (path: string) => {
  const clean = path.replace(/\/$/, "");
  return PAGES.find((entry) => entry.path === clean);
};

/** The page in this language, or in English when it isn't translated yet. */
export const pathIn = (path: string, lang: Lang) => {
  const local = localPath(path, lang);
  return findPage(local) ? local : path;
};
