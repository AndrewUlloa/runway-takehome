import { TRANSLATED } from "@repo/shared/content/locales";
import type { APIRoute, GetStaticPaths } from "astro";
import { answers } from "../../content/ask";

export const getStaticPaths = (() =>
  TRANSLATED.map((lang) => ({
    params: { lang },
    props: { lang },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => Response.json(answers(props.lang));
