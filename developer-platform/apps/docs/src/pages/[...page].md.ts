import { markdownPath } from "@repo/shared/content/page";
import type { APIRoute, GetStaticPaths } from "astro";
import { PAGES } from "../content/pages";

/** Each page as Markdown, at its own address plus ".md". */
export const getStaticPaths = (() =>
  PAGES.map(({ path, markdown }) => ({
    params: { page: markdownPath(path).slice(1, -3) },
    props: { markdown },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(props.markdown, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
