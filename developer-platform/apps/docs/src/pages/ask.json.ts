import type { APIRoute } from "astro";
import { answers } from "../content/ask";

export const GET: APIRoute = () => Response.json(answers("en"));
