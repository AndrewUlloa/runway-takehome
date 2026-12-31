import type { APIRoute } from "astro";
import { releasesFeed } from "../../releases/feeds";

export const GET: APIRoute = () => releasesFeed("en");
