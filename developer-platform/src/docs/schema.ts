import type { Lang, Page } from "./pages";
import { AUTHOR, absolute, SITE_NAME } from "./site";

/** Structured data. It names Andrew as the author, never Runway. */
export function structuredData(
  page: Page,
  { description, lang = "en" }: { description: string; lang?: Lang },
) {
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
        inLanguage: lang,
        dateModified: page.updated,
        author,
        publisher: author,
        image: absolute(`/og/${page.art.file}-og-en.jpg`),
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
                { name: "Docs", item: absolute("/") },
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
