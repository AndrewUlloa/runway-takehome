import { PAGES } from "@repo/shared/content/pages";
import type { APIRoute, GetStaticPaths } from "astro";

/** Each page as Markdown, at its own address plus ".md". */
export const getStaticPaths = (() =>
  PAGES.map(({ path, markdown }) => ({
    params: { page: path.slice(1) },
    props: { markdown },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(props.markdown, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
