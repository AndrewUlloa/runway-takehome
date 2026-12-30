import type { APIRoute } from "astro";
import { sectionsIn } from "../content/ask-index";

export const GET: APIRoute = () => Response.json(sectionsIn("en"));
