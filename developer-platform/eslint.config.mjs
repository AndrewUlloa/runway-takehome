import parser from "@typescript-eslint/parser";
import * as astro from "astro-eslint-parser";
import { defineConfig } from "eslint/config";
import outtrue from "outtrue";

// Oxlint reads only the scripts of an Astro file, so ESLint checks the markup
// with the same Outtrue rules. Every other file is Oxlint's.
export default defineConfig(
  { ignores: ["**/dist/**", "**/.astro/**", "**/.next/**"] },
  {
    files: ["**/*.astro"],
    languageOptions: {
      parser: astro,
      parserOptions: { parser, extraFileExtensions: [".astro"] },
    },
    plugins: { outtrue },
    rules: {
      ...outtrue.configs.recommended.rules,
      "outtrue/index-in-sync": "off",
    },
    settings: { outtrue: { primitives: "src/components/ui" } },
  },
);
