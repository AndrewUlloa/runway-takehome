import type { SVGProps } from "react";

const paths = {
  plus: "M10 4v12M4 10h12",
  close: "m5 5 10 10M15 5 5 15",
  arrow: "M4 10h12m-5-5 5 5-5 5",
  upload: "M10 13V3m-4 4 4-4 4 4M4 12v5h12v-5",
  sketch: "m4 13 9-9 3 3-9 9H4v-3Zm7-7 3 3",
  refresh: "M16 7a6 6 0 1 0 .2 5M16 3v4h-4",
  settings: "M3 6h14M3 14h14M7 3v6m6 2v6",
  image: "M3 3h14v14H3z m1 12 4-4 3 3 2-2 3 3M13 7h.01",
} as const;

export function ComposerIcon({
  name,
  ...props
}: SVGProps<SVGSVGElement> & { name: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      className="workspace-icon shrink-0"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 20 20"
      {...props}
    >
      <path d={paths[name]} />
    </svg>
  );
}
