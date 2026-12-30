import type { APIRoute } from "astro";
import { openapi } from "../content/discovery";

export const GET: APIRoute = () => Response.json(openapi());
