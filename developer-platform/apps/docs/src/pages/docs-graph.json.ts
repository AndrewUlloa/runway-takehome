import type { APIRoute } from "astro";
import { graph } from "../analytics/graph";

export const GET: APIRoute = () => Response.json(graph());
