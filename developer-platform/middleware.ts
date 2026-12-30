// Vercel runs this before it looks for a file. It gives assistants Markdown
// when they ask for it, and tells every reader where to find it.
// The build reads the matcher as text, so the paths are written out here. A
// test checks them against apps/docs/src/content/pages.ts.

import { next, rewrite } from "@vercel/functions";

export const config = {
  runtime: "nodejs",
  matcher: [
    "/",
    "/guides/quickstart",
    "/ja/guides/quickstart",
    "/ko/guides/quickstart",
    "/fr/guides/quickstart",
    "/pt-br/guides/quickstart",
    "/sign-up",
    "/ja/sign-up",
    "/ko/sign-up",
    "/fr/sign-up",
    "/pt-br/sign-up",
    "/console/billing",
    "/ja/console/billing",
    "/ko/console/billing",
    "/fr/console/billing",
    "/pt-br/console/billing",
    "/console/keys",
    "/ja/console/keys",
    "/ko/console/keys",
    "/fr/console/keys",
    "/pt-br/console/keys",
    "/playground",
    "/ja/playground",
    "/ko/playground",
    "/fr/playground",
    "/pt-br/playground",
  ],
};

/** How much a request wants a type, from 0 to 1. Only an exact match counts,
 * because browsers accept anything. */
function weight(accept: string, type: string) {
  for (const part of accept.toLowerCase().split(",")) {
    const [name, ...params] = part.split(";").map((text) => text.trim());
    if (name !== type) continue;
    const q = params.find((param) => param.startsWith("q="));
    return q ? Number(q.slice(2)) || 0 : 1;
  }
  return 0;
}

export default function middleware(request: Request) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/$/, "");
  const markdown = `${path || "/index"}.md`;
  const accept = request.headers.get("accept") ?? "";
  const wanted = weight(accept, "text/markdown");
  const discovery =
    '</llms.txt>; rel="describedby"; type="text/plain", </.well-known/api-catalog>; rel="api-catalog"';

  if (wanted > 0 && wanted >= weight(accept, "text/html")) {
    return rewrite(new URL(markdown, url), {
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        Link: `<${path || "/"}>; rel="canonical", ${discovery}`,
        Vary: "Accept",
      },
    });
  }
  return next({
    headers: {
      Link: `<${markdown}>; rel="alternate"; type="text/markdown", ${discovery}`,
      Vary: "Accept",
    },
  });
}
