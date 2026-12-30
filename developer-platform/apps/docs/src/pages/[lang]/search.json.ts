import { type Lang, TRANSLATED } from "@repo/shared/content/locales";
import type { APIRoute, GetStaticPaths } from "astro";
import { entriesFor } from "../../search";

export const getStaticPaths = (() =>
  TRANSLATED.map((lang) => ({ params: { lang } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) =>
  Response.json(entriesFor(params.lang as Lang));
