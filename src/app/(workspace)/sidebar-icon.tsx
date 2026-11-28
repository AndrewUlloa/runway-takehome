import type { DestinationIcon } from "./destinations";

const strokes: Record<DestinationIcon, string> = {
  home: "m3 9 7-6 7 6v7H3z M8 16v-5h4v5",
  agent:
    "M10 2v3m0 10v3M2 10h3m10 0h3M10 6l1.3 2.7L14 10l-2.7 1.3L10 14l-1.3-2.7L6 10l2.7-1.3L10 6Z",
  tool: "m5 15 8-8 2 2-8 8H5z M11 9l2 2m1-7 2-2m0 4h2m-5-2V2",
  studio: "M3 3h5v5H3z M12 3h5v5h-5z M3 12h5v5H3z M12 12h5v5h-5z",
  workflow: "M3 3h5v5H3z M12 12h5v5h-5z M5.5 8v3a3.5 3.5 0 0 0 3.5 3.5h3",
  plugin: "M7 3v4m6-4v4M5 7h10v2a5 5 0 0 1-10 0V7Zm5 7v3",
  projects: "M3.5 8h13v8h-13z M5 5h10M7 2.5h6",
  brand: "M4 3h12v14H4z M8 3v14m3-5 2-4 2 4m-3.5-1h3",
  more: "M4 10h.1m5.9 0h.1m5.9 0h.1",
  timeline: "M3 4h14v12H3z M3 10h14M8 4v6m4 0v6",
  media: "M3 4h14v12H3z m1 10 4-4 3 3 2-2 3 3M13 8h.1",
};

export function SidebarIcon({ name }: { name: DestinationIcon }) {
  return (
    <svg
      aria-hidden="true"
      className="workspace-icon shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 20 20"
    >
      <path d={strokes[name]} />
    </svg>
  );
}
