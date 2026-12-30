// The film at the top of the redesign post. One story: someone opens the
// Quickstart, copies the prompt for their coding agent, jumps to the step that
// makes an image, and copies its command. record.mjs captures the real page in
// each of these states and films it. GROUND is the page's own background, which
// record.mjs fills in for each theme.

/** The marks of the story, in seconds. Every shot, move and sound uses them. */
const T = {
  prompt: 3.4,
  copyPrompt: 5,
  contents: 7,
  jump: 8.4,
  step: 9.8,
  copyCommand: 11.3,
  wide: 13.4,
  end: 17.4,
};
/** The button's own swap, in seconds: its label grows from 94% as it appears. */
const SWAP = 0.3;
/** How long the button says "Copied", from the page's own button. */
const COPIED_FOR = 1.4;

showcase.film({
  title: "Runway Dev docs",
  format: "wide",
  ground: GROUND,
  // The green of "Copied" and the blue of the main button are the product's.
  color: "source",
  timbre: "wood",
  frameless: true,

  setup(s) {
    const { $, rect, states } = s;
    // The command's place is known once the page has scrolled to its step.
    const [command] = states.step.parts.command;
    return {
      title: rect($("h1")),
      prompt: rect($('[aria-label="Copy Prompt code"]')),
      link: rect($("[data-film-link]")),
      command: {
        cx: rect(s.subject).x + command.x + command.w / 2,
        cy: rect(s.subject).y + command.y + command.h / 2,
      },
    };
  },

  timeline(s) {
    const { $, kit, states, M, E, init, to } = s;
    const prompt = $("[data-film-prompt]");
    const command = $("[data-film-command]");
    const contents = $("[data-film-contents]");

    // Each button sinks, says "Copied", and goes back by itself.
    const copy = (button, part, at, name) => {
      kit.tap(button, at);
      const face = (state) => states[state].parts[part][0].html;
      kit.become(button, [
        { t: at, html: face(name) },
        { t: at + COPIED_FOR, html: face("rest") },
      ]);
      init(part, 1);
      for (const swap of [at, at + COPIED_FOR]) {
        to(part, swap, 0, 0);
        to(part, swap, SWAP, 1);
      }
    };
    M.buttons = { prompt, command };
    copy(prompt, "prompt", T.copyPrompt, "promptCopied");
    copy(command, "command", T.copyCommand, "commandCopied");

    // The contents list marks the new step, and the page moves to it.
    kit.tap($("[data-film-link]"), T.jump);
    kit.become(contents, [
      { t: T.jump, html: states.step.parts.contents[0].html },
    ]);
    kit.scroll($(".surface > main"), {
      t: T.jump,
      dur: 0.6,
      to: states.rest.parts.command[0].y - states.step.parts.command[0].y,
    });

    const { title, prompt: p, link, command: c } = M;
    const z = s.fitZ(0);
    return {
      duration: T.end,
      shots: [
        {
          t0: 0,
          t1: T.prompt,
          pitch: 36,
          yaw: -8,
          a: { x: title.x + 270, y: title.cy + 60, z: 2.5 },
          b: { x: title.x + 285, y: title.cy + 66, z: 2.7 },
          f: { x: title.x + 90, y: title.cy + 6 },
          fadeIn: 1.2,
        },
        {
          t0: T.prompt,
          t1: T.contents,
          ...s.ISO,
          a: { x: p.cx - 262, y: p.cy + 22, z: 2.45 },
          b: { x: p.cx - 240, y: p.cy + 18, z: 2.65 },
          f: { x: p.cx - 60, y: p.cy + 10 },
          d0: 210,
        },
        {
          t0: T.contents,
          t1: T.step,
          ...s.ISO,
          a: { x: link.x + 90, y: link.cy - 34, z: 3.5 },
          b: { x: link.x + 96, y: link.cy - 24, z: 3.8 },
          f: { x: link.x + 50, y: link.cy },
        },
        {
          t0: T.step,
          t1: T.wide,
          ...s.ISO,
          a: { x: c.cx - 262, y: c.cy + 30, z: 2.4 },
          b: { x: c.cx - 240, y: c.cy + 26, z: 2.6 },
          f: { x: c.cx - 60, y: c.cy + 14 },
          d0: 210,
        },
        {
          t0: T.wide,
          t1: T.end,
          a: { x: s.W / 2, y: s.H / 2, z: z * 1.17 },
          b: { x: s.W / 2, y: s.H / 2, z },
          ease: (u) => E.out(s.clamp(u / 0.82)),
          fadeIn: 0.7,
          fadeOut: 0.9,
        },
      ],
      cues: [
        { t: T.copyPrompt, cue: "tap" },
        { t: T.jump, cue: "select" },
        { t: T.copyCommand, cue: "tap" },
      ],
      scenes: [
        ["Page", 0],
        ["Prompt", T.prompt],
        ["Contents", T.contents],
        ["Command", T.step],
        ["Wide", T.wide],
      ],
    };
  },

  frame(t, s) {
    for (const [part, button] of Object.entries(s.M.buttons)) {
      const shown = s.val(part, t);
      const label = button.querySelector(".copy-state");
      label.style.opacity = shown.toFixed(3);
      label.style.transform = `scale(${(0.94 + 0.06 * shown).toFixed(4)})`;
    }
  },
});
