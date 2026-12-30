import type { APIRoute } from "astro";
import { ANSWERS } from "../content/ask";

export const GET: APIRoute = () => Response.json(ANSWERS);
