// Copies the generated tokens from the design-system folder at the repository root.
// Pass a path to copy from somewhere else: pnpm sync:tokens /path/to/tokens.css
import { copyFileSync } from "node:fs";

const source =
  process.argv[2] ?? new URL("../../design-system/tokens.css", import.meta.url);
copyFileSync(source, new URL("../src/styles/tokens.css", import.meta.url));
