import type { APIRoute } from "astro";
import { ANSWERS } from "../docs/ask";

export const GET: APIRoute = () => Response.json(ANSWERS);
