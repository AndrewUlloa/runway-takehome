// Records the film at the top of the redesign post again, in both themes, from
// a site that's running. It uses the showcase-ui skill (MIT) from
// https://github.com/noemuch/skills, which isn't part of this repository, and
// needs ffmpeg and Playwright.
//
//   git clone https://github.com/noemuch/skills ~/skills   # written at 5033e35
//   pnpm --filter ./apps/docs build                        # and serve its dist
//   SHOWCASE_UI=~/skills/skills/showcase-ui node film/record.mjs http://localhost:4321
//
// Add --stills to stop before the video, and look at stills/sheet.png.

import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const site = process.argv[2];
const skill = process.env.SHOWCASE_UI;
if (!(site && skill))
  throw new Error(
    "Give the site's address, and the skill's folder in SHOWCASE_UI.",
  );
const stillsOnly = process.argv.includes("--stills");
const here = import.meta.dirname;
const out = join(here, "../public/blog");
const THEMES = { dark: "#000000", light: "#fafafa" };

/** Runs in the page. It names what the film acts on, and lets Copy work without
 * asking for the clipboard. */
const prepare = () => {
  const name = (key, element) => element.setAttribute(`data-film-${key}`, "");
  const seen = (selector) =>
    [...document.querySelectorAll(selector)].find((element) =>
      element.checkVisibility(),
    );
  name("prompt", document.querySelector('[aria-label="Copy Prompt code"]'));
  name("command", document.querySelector('[aria-label="Copy Terminal code"]'));
  name("contents", seen(".toc"));
  name("link", seen('.toc a[href="#3-generate-an-image"]'));
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText: () => Promise.resolve() },
  });
};

const plan = (theme) => ({
  title: "Runway Dev docs",
  url: `${site}/guides/quickstart/`,
  subject: ".shell",
  scheme: theme,
  viewport: { width: 1920, height: 1080 },
  parts: {
    prompt: "[data-film-prompt]",
    command: "[data-film-command]",
    contents: "[data-film-contents]",
  },
  states: [
    {
      name: "rest",
      do: [
        {
          click: `button[aria-label="${theme === "dark" ? "Dark" : "Light"}"]:visible`,
        },
        { eval: `(${prepare})(); document.activeElement.blur()` },
        { leave: true },
      ],
    },
    {
      name: "promptCopied",
      do: [{ click: "[data-film-prompt]" }, { leave: true }],
      wait: 700,
    },
    {
      name: "step",
      do: [{ click: "[data-film-link]" }, { leave: true }],
      wait: 2500,
    },
    {
      name: "commandCopied",
      do: [{ click: "[data-film-command]" }, { leave: true }],
      wait: 700,
    },
  ],
});

for (const [theme, ground] of Object.entries(THEMES)) {
  const film = join(tmpdir(), `docs-film-${theme}`);
  const run = (script, ...args) =>
    execFileSync("node", [join(skill, "scripts", `${script}.mjs`), ...args], {
      stdio: "inherit",
    });
  mkdirSync(film, { recursive: true });
  writeFileSync(join(film, "capture.json"), JSON.stringify(plan(theme)));
  const source = readFileSync(join(here, "film.js"), "utf8");
  writeFileSync(
    join(film, "film.js"),
    source.replace("ground: GROUND", `ground: "${ground}"`),
  );
  run("capture", "--plan", join(film, "capture.json"));
  run("build", "--dir", film);
  run("stills", "--dir", film);
  run("check", "--dir", film);
  if (stillsOnly) continue;
  const video = join(film, "film.mp4");
  run(
    "render",
    "--dir",
    film,
    "--out",
    video,
    "--scale",
    "1",
    "--crf",
    "20",
    "--workers",
    "3",
  );
  run("check", "--dir", film, "--video", video);
  mkdirSync(out, { recursive: true });
  cpSync(video, join(out, `docs-film-${theme}.mp4`));
  // The whole page at rest, for before it plays and for less motion.
  execFileSync("ffmpeg", [
    ...["-v", "error", "-y", "-ss", "15.8", "-i", video, "-frames:v", "1"],
    ...["-q:v", "3", join(out, `docs-film-${theme}.jpg`)],
  ]);
}
