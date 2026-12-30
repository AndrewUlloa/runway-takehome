import type { APIRoute } from "astro";
import { skill } from "../../../../content/discovery";

export const GET: APIRoute = () =>
  new Response(skill(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
