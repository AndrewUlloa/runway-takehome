import type { APIRoute } from "astro";
import { skillIndex } from "../../../content/discovery";

export const GET: APIRoute = () => Response.json(skillIndex());
