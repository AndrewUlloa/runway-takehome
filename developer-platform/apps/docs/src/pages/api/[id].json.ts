import type { APIRoute, GetStaticPaths } from "astro";
import { REFERENCE } from "../../api/reference";

/** The samples for every model of one operation. A page asks for them when
 * someone picks another model. */
export const getStaticPaths = (() =>
  REFERENCE.flatMap(({ id, variants }) =>
    variants ? [{ params: { id }, props: { variants } }] : [],
  )) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => Response.json(props.variants);
