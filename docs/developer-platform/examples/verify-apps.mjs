// Type-checks the files in apps.md against the current packages. It runs nothing and contacts nobody.
//
// Setup, in an empty folder outside this repository:
//   npm init -y && npm pkg set type=module
//   npm install @runwayml/sdk @runwayml/avatars @runwayml/avatars-react @runwayml/avatars-node-rpc \
//     @livekit/agents @livekit/agents-plugin-runway @livekit/agents-plugin-google react zod \
//     express koa @koa/router koa-bodyparser socket.io typescript \
//     @types/node @types/react @types/express @types/koa @types/koa__router @types/koa-bodyparser
//   python3 -m venv v && v/bin/pip install livekit-agents livekit-plugins-runway livekit-plugins-google python-dotenv pyright
// Run: node verify-apps.mjs <that folder>
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const tools = resolve(process.argv[2] ?? ".");
const work = join(tools, "apps");
rmSync(work, { recursive: true, force: true });

const files = [
  ...readFileSync(join(here, "apps.md"), "utf8").matchAll(
    /^#### (\S+)\n\n```\w+\n([\s\S]*?)^```$/gm,
  ),
];
for (const [, name, code] of files) {
  mkdirSync(dirname(join(work, name)), { recursive: true });
  writeFileSync(join(work, name), code);
}
writeFileSync(join(work, "styles.d.ts"), 'declare module "*.css";\n');
writeFileSync(
  join(work, "tsconfig.json"),
  JSON.stringify({
    compilerOptions: {
      noEmit: true,
      strict: true,
      skipLibCheck: true,
      target: "es2022",
      module: "esnext",
      moduleResolution: "bundler",
      moduleDetection: "force",
      jsx: "react-jsx",
      lib: ["es2023", "dom", "dom.iterable"],
      types: ["node"],
      paths: { "@/*": ["./*"] },
    },
    include: ["**/*.ts", "**/*.tsx"],
  }),
);

const run = (command, args) =>
  execFileSync(command, args, { cwd: tools, stdio: "inherit" });
run("npx", ["tsc", "--project", work]);
run(join(tools, "v/bin/pyright"), [
  "--pythonpath",
  join(tools, "v/bin/python"),
  work,
]);
console.log(`All ${files.length} files passed.`);
