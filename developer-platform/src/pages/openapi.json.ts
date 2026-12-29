import type { APIRoute } from "astro";
import { openapi } from "../docs/discovery";

export const GET: APIRoute = () => Response.json(openapi());
