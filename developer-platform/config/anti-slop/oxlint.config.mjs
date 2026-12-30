import antiSlop from "ultracite/oxlint/anti-slop";

// Biome owns the existing lint and format rules. This pass adds only anti-slop.
export default {
  categories: { correctness: "off" },
  extends: [antiSlop],
  ignorePatterns: [
    "**/node_modules/**",
    "**/.git/**",
    "**/.agents/**",
    "**/.claude/**",
    "**/.cursor/skills/**",
    "**/agentation/**",
    "**/_generated/**",
    "**/*.gen.*",
    "**/*.generated.*",
    "**/*.auto.*",
    "**/generated/**",
    "**/auto-generated/**",
    "**/codegen/**",
    "**/__generated__/**",
    "**/next-env.d.ts",
    "**/.next/**",
    "**/.turbo/**",
    "**/.vercel/**",
    "**/dist/**",
    "**/build/**",
    "**/out/**",
    "**/coverage/**",
    "**/storybook-static/**",
  ],
};
