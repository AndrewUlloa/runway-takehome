// Every page a reader or an assistant should find. The /components page is for
// design review, so it isn't listed.

import { artOf } from "@repo/shared/content/art";
import { flatNav, ROUTES } from "@repo/shared/content/links";
import { LANGS, type Lang, localPath } from "@repo/shared/content/locales";
import { markdownPage } from "@repo/shared/content/markdown";
import {
  PAGE_TYPES,
  type Page,
  UPDATED,
  versionsOf,
} from "@repo/shared/content/page";
import { PLATFORM_PAGES } from "@repo/shared/content/platform-pages";
import { API_PAGES } from "../api/pages";
import { RELEASE_PAGES } from "../releases/pages";
import art from "./art.json";
import { markdownBody } from "./blocks";
import { CONTENT, type ContentPage, findContent } from "./content";
import { quickstart } from "./quickstart";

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
    type: "quickstart",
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

/** The words on each link image, from imagery/pages.json. */
const ART: Record<string, { title: string; type: string } | undefined> = art;

function contentPage(content: ContentPage): Page {
  const { path, lang, title, summary, description, type, updated } = content;
  const slug = path === "/" ? "index" : path.slice(1);
  const drawn = ART[slug] ?? { title, type: PAGE_TYPES[type] };
  return {
    path: localPath(path, lang),
    lang,
    versions: LANGS.filter((version) => findContent(path, version)).map(
      (version) => ({ lang: version, path: localPath(path, version) }),
    ),
    title,
    description,
    summary,
    updated,
    type,
    schema: type === "home" ? "WebPage" : "TechArticle",
    art: artOf(
      slug.replaceAll("/", "-"),
      `${drawn.title}. ${drawn.type}. Runway Dev`,
    ),
    // Built when it's asked for, because its links depend on the other pages.
    get markdown() {
      return markdownPage({
        title,
        description,
        path: localPath(path, lang),
        updated,
        related: content.related.flatMap(
          ({ path }) => resolve(path, lang) ?? [],
        ),
        body: `${summary}\n\n${markdownBody(content)}`,
      });
    },
  };
}

export const PAGES: readonly Page[] = [
  ...QUICKSTARTS,
  ...PLATFORM_PAGES,
  ...CONTENT.map(contentPage),
  ...API_PAGES,
  ...RELEASE_PAGES,
];

const byPath = new Map(PAGES.map((page) => [page.path, page]));

export const findPage = (path: string) =>
  byPath.get(path.replace(/(.)\/$/, "$1"));

/** Where a link should go: the page in this language, or in English if it isn't
 * translated. Nothing if the page doesn't exist yet. */
export function resolve(target: string, lang: Lang) {
  const [, path, hash] = /^([^#]*)(.*)$/.exec(target) ?? [];
  // Files such as /llms.txt aren't pages.
  if (/\.(json|md|txt|xml)$/.test(path)) return target;
  const found = [localPath(path, lang), path].find((option) =>
    byPath.has(option),
  );
  return found && found + hash;
}

/** The pages before and after one in the sidebar, skipping any that don't exist
 * yet. */
export function neighbors(path: string) {
  const list = flatNav().filter((item) => resolve(item.path, "en"));
  const at = list.findIndex((item) => item.path === path);
  return at < 0 ? {} : { previous: list[at - 1], next: list[at + 1] };
}
