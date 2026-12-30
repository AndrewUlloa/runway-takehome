// Every page a reader or an assistant should find. The /components page is for
// design review, so it isn't listed.

import { ROUTES } from "@repo/shared/content/links";
import { type Lang, localPath } from "@repo/shared/content/locales";
import { type Page, UPDATED, versionsOf } from "@repo/shared/content/page";
import { PLATFORM_PAGES } from "@repo/shared/content/platform-pages";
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

export const PAGES: readonly Page[] = [...QUICKSTARTS, ...PLATFORM_PAGES];

export const findPage = (path: string) => {
  const clean = path.replace(/\/$/, "");
  return PAGES.find((entry) => entry.path === clean);
};

/** The page in this language, or in English when it isn't translated yet. */
export const pathIn = (path: string, lang: Lang) => {
  const local = localPath(path, lang);
  return findPage(local) ? local : path;
};
