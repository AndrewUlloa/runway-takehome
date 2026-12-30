import { LOCALES } from "./locales";
import type { Page } from "./page";
import { AUTHOR, absolute, SITE_NAME } from "./site";
import { translator } from "./translate";

/** Structured data. It names Andrew as the author, never Runway. */
export function structuredData(
  page: Page,
  { description }: { description: string },
) {
  const { lang } = page;
  const art = page.art.alt[lang] ? lang : "en";
  const url = absolute(page.path);
  const author = { "@type": "Person", name: AUTHOR };
  const article = page.schema === "TechArticle";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": page.schema,
        "@id": `${url}#page`,
        url,
        name: page.title,
        ...(article && {
          headline: page.title,
          proficiencyLevel: "Beginner",
          mainEntityOfPage: url,
        }),
        description,
        inLanguage: LOCALES[lang].html,
        dateModified: page.updated,
        author,
        publisher: author,
        image: absolute(`/og/${page.art.file}-og-${art}.jpg`),
        isPartOf: {
          "@type": "WebSite",
          "@id": `${absolute("/")}#site`,
          name: SITE_NAME,
          url: absolute("/"),
        },
      },
      ...(article
        ? [
            {
              "@type": "BreadcrumbList",
              "@id": `${url}#breadcrumbs`,
              itemListElement: [
                {
                  name: page.section?.name ?? translator(lang)("Docs"),
                  item: absolute(page.section?.path ?? "/"),
                },
                { name: page.title, item: url },
              ].map((item, index) => ({
                "@type": "ListItem",
                position: index + 1,
                ...item,
              })),
            },
          ]
        : []),
    ],
  };
}
