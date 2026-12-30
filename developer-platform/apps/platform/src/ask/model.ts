// The model that answers. On Vercel, requests go to AI Gateway with the
// deployment's own identity, so there is no key to keep.

import { gateway, type LanguageModel } from "ai";
import { mockModel } from "./mock";

/** Small and cheap, and it only has to read what it is given. */
export const MODEL = "anthropic/claude-haiku-5.5";

/** Null when no model can answer here. The panel then falls back to the
 * prepared answers. */
export function modelFor(headers: Headers): LanguageModel | null {
  const { ASK_AI, VERCEL, VERCEL_OIDC_TOKEN, AI_GATEWAY_API_KEY } = process.env;
  // Turns the model off without a new version of the site.
  if (ASK_AI === "off") return null;
  // Made-up answers for tests on a computer, and never online.
  if (ASK_AI === "mock" && !VERCEL) return mockModel();
  const online = VERCEL && headers.has("x-vercel-oidc-token");
  return online || VERCEL_OIDC_TOKEN || AI_GATEWAY_API_KEY
    ? gateway(MODEL)
    : null;
}
