import type { APIRoute } from "astro";
import { changelogFeed } from "../../releases/feeds";

export const GET: APIRoute = () => changelogFeed("en");
