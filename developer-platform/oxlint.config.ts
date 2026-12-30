import { withBaseline } from "outtrue";
import recommended from "outtrue/configs/recommended.json" with {
  type: "json",
};
import { defineConfig } from "oxlint";
import baseline from "./config/outtrue/baseline.json" with { type: "json" };

// Biome owns the general rules and the format. This adds only Outtrue's
// interface rules, from interfaces.dev/lint-rules.
export default defineConfig(
  withBaseline(
    {
      categories: { correctness: "off" },
      extends: [recommended],
      ignorePatterns: ["**/dist/**", "**/.astro/**", "**/.next/**"],
      rules: {
        // The /components page is the index of the shared components.
        "outtrue/index-in-sync": "off",
      },
      settings: { outtrue: { primitives: "src/components/ui" } },
    },
    baseline,
  ),
);
