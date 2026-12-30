// The phone menu is a native popover, so its button opens and closes it without
// this script. The script keeps the button's name and state right, moves focus
// in and back, and wraps Tab inside the panel.

export function watchPhoneMenu(signal: AbortSignal) {
  const panel = document.querySelector<HTMLElement>(".menu-panel");
  const button = document.querySelector<HTMLElement>(".menu-button");
  if (!(panel && button)) return;

  panel.addEventListener(
    "toggle",
    (event) => {
      const open = (event as ToggleEvent).newState === "open";
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute(
        "aria-label",
        (open ? button.dataset.close : button.dataset.open) ?? "",
      );
      if (open) {
        panel.focus({ preventScroll: true });
        panel
          .querySelector('[aria-current="page"]')
          ?.scrollIntoView({ block: "center" });
        return;
      }
      // Focus stays where a press outside has already put it.
      const here = document.activeElement;
      if (here === null || here === document.body || panel.contains(here)) {
        if (button.checkVisibility()) button.focus();
        else document.getElementById("main")?.focus({ preventScroll: true });
      }
    },
    { signal },
  );

  panel.addEventListener(
    "click",
    (event) => {
      if ((event.target as Element).closest("a[href]")) panel.hidePopover();
    },
    { signal },
  );

  panel.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "Tab") return;
      const stops = panel.querySelectorAll<HTMLElement>("a[href], button");
      const first = stops[0];
      const last = stops[stops.length - 1];
      const here = document.activeElement;
      if (event.shiftKey && (here === first || here === panel)) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && here === last) {
        event.preventDefault();
        first?.focus();
      }
    },
    { signal },
  );

  // The menu closes at the width where its button goes away.
  addEventListener(
    "resize",
    () => {
      if (panel.matches(":popover-open") && !button.checkVisibility()) {
        panel.hidePopover();
      }
    },
    { signal },
  );
}
