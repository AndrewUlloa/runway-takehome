export const creativeDestinations = [
  { href: "/", title: "Home", icon: "home" },
  { href: "/agent", title: "Agent", icon: "agent" },
  { href: "/tool", title: "Tool", icon: "tool" },
  { href: "/app-studio", title: "App Studio", icon: "studio" },
  { href: "/workflows", title: "Workflows", icon: "workflow" },
  { href: "/plugins", title: "Plugins", icon: "plugin" },
  { href: "/brand-kits", title: "Brand Kits", icon: "brand" },
  { href: "/more", title: "More", icon: "more" },
] as const;

export const projectDestinations = [
  { href: "/projects", title: "Projects", icon: "projects" },
  { href: "/media", title: "Assets", icon: "media" },
  { href: "/timeline", title: "Timeline", icon: "timeline" },
] as const;

export type DestinationIcon =
  | (typeof creativeDestinations)[number]["icon"]
  | (typeof projectDestinations)[number]["icon"];
