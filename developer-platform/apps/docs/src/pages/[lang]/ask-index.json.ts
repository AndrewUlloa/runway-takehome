import { TRANSLATED } from "@repo/shared/content/locales";
import type { APIRoute, GetStaticPaths } from "astro";
import { sectionsIn } from "../../content/ask-index";

export const getStaticPaths = (() =>
  TRANSLATED.map((lang) => ({
    params: { lang },
    props: { lang },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  Response.json(sectionsIn(props.lang));
