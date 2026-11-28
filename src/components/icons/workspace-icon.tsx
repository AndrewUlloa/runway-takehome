import {
  ChevronDown,
  CircleCheck,
  DraftingCompass,
  Ellipsis,
  Film,
  Folder,
  GalleryVerticalEnd,
  Gift,
  House,
  LayoutGrid,
  ListFilter,
  Megaphone,
  Menu,
  MessageCircleQuestion,
  PanelLeft,
  Plug,
  Plus,
  SwatchBook,
  Workflow,
  X,
} from "lucide-react";
import { cn } from "../../lib/cn";

const icons = {
  announcement: Megaphone,
  brand: SwatchBook,
  chevronDown: ChevronDown,
  close: X,
  filter: ListFilter,
  gift: Gift,
  help: MessageCircleQuestion,
  home: House,
  media: Folder,
  menu: Menu,
  more: Ellipsis,
  panelLeft: PanelLeft,
  plugin: Plug,
  plus: Plus,
  projects: GalleryVerticalEnd,
  status: CircleCheck,
  studio: LayoutGrid,
  timeline: Film,
  tool: DraftingCompass,
  workflow: Workflow,
};

export type WorkspaceIconName = keyof typeof icons | "agent";

export function WorkspaceIcon({
  name,
  className,
}: {
  name: WorkspaceIconName;
  className?: string;
}) {
  const classes = cn(
    "workspace-icon shrink-0",
    name === "plugin" && "rotate-45",
    className,
  );

  if (name === "agent") {
    return (
      <svg
        aria-hidden="true"
        className={classes}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <circle cx="10" cy="4" r="2" />
        <circle cx="16" cy="10" r="2" />
        <circle cx="10" cy="16" r="2" />
        <circle cx="4" cy="10" r="2" />
      </svg>
    );
  }

  const Icon = icons[name];
  return (
    <Icon
      aria-hidden="true"
      className={classes}
      fill={name === "more" ? "currentColor" : "none"}
      size={16}
      strokeWidth={1.5}
    />
  );
}
