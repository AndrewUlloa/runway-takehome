import type { APIRoute } from "astro";
import { MARKDOWN } from "../../docs/quickstart";

export const GET: APIRoute = () =>
  new Response(MARKDOWN, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
