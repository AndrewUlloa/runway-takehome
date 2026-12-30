import type { APIRoute } from "astro";
import { entriesFor } from "../search";

export const GET: APIRoute = () => Response.json(entriesFor("en"));
