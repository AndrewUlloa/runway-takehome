import type { APIRoute } from "astro";
import { llms } from "../content/discovery";

export const GET: APIRoute = () =>
  new Response(llms(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
