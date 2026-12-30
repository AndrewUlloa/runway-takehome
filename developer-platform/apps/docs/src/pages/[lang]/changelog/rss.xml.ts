import type { APIRoute, GetStaticPaths } from "astro";
import { changelogFeed } from "../../../releases/feeds";
import { TRANSLATED_RELEASES } from "../../../releases/pages";

export const getStaticPaths = (() =>
  TRANSLATED_RELEASES.map((lang) => ({
    params: { lang },
    props: { lang },
  }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => changelogFeed(props.lang);
