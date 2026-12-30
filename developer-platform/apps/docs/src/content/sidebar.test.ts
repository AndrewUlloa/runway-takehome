import { isExternal, type NavItem, SIDEBAR } from "@repo/shared/content/links";
import { TRANSLATED } from "@repo/shared/content/locales";
import { sidebarLabel } from "@repo/shared/content/translate";
import { describe, expect, it } from "vitest";
import { resolve } from "./pages";

/** Every link in the sidebar of docs.dev.runwayml.com, on 30 December 2026. The
 * playground is the only one whose address differs here. */
const RUNWAY = `
/guides/quickstart /guides/setup /guides/plugin /guides/mcp
/guides/using-the-api /guides/models /guides/professional-outputs
/guides/pricing /guides/go-live /playground
/model-routers /model-routers/configuration /model-routers/generating
/characters /characters/quickstart /characters/create-your-own
/characters/concepts /characters/integration /characters/widget
/characters/documents /characters/custom-voice /characters/tools
/characters/tools/client-tools /characters/tools/server-tools
/characters/tools/best-practices /characters/tools/reference
/characters/video-meeting /characters/screens /characters/livekit
/characters/elevenlabs /characters/troubleshooting
https://github.com/runwayml/avatars-sdk-react
/recipes /recipes/product-ad /recipes/product-swap /recipes/product-ugc
/recipes/multi-shot-video /recipes/ad-localization
/recipes/marketing-stock-image /recipes/product-campaign-image
/recipes/reference-media
/workflows /workflows/publishing /workflows/running
/api-details/sdks /assets/inputs /assets/outputs /assets/uploads
/api-details/moderation
/usage/autobilling /usage/tiers /usage/attribution
/usage/organizations-and-roles /usage/request-tags
/usage/workspace-reporting /usage/aws-marketplace
https://github.com/runwayml/hair-makeover-api-demo
https://github.com/runwayml/chrome-extension-tutorial
https://github.com/runwayml/try-on-chrome-extension
https://github.com/runwayml/figma-plugin
/errors/errors /errors/task-failures /errors/troubleshooting
/changelog /api-details/versioning /api-details/versions/2024-11-06
`
  .trim()
  .split(/\s+/);

const all = SIDEBAR.flatMap(({ items }) =>
  items.flatMap((item): NavItem[] => [item, ...(item.items ?? [])]),
);

describe("the sidebar", () => {
  it("has everything that Runway's has", () => {
    const paths = new Set(all.map(({ path }) => path));
    expect(RUNWAY.filter((path) => !paths.has(path))).toEqual([]);
  });

  it("leads somewhere from every item", () => {
    const dead = all.filter(
      ({ path }) => !(isExternal(path) || resolve(path, "en")),
    );
    expect(dead).toEqual([]);
  });

  it.each(TRANSLATED)("translates Runway's short names in %s", (lang) => {
    for (const item of all.filter(({ inSidebar }) => inSidebar))
      expect(sidebarLabel(item, lang), item.path).not.toBe(item.label);
  });
});
