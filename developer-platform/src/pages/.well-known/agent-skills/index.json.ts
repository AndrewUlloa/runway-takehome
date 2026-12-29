import type { APIRoute } from "astro";
import { skillIndex } from "../../../docs/discovery";

export const GET: APIRoute = () => Response.json(skillIndex());
