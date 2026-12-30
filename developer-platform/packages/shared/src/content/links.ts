// The sidebar, and the pages this demo contains. An item without an href
// belongs to the full docs site, so it is shown as plain text.

export const ROUTES = {
  quickstart: "/guides/quickstart",
  signUp: "/sign-up",
  logIn: "/log-in",
  resetPassword: "/reset-password",
  support: "/support",
  credits: "/console/billing",
  keys: "/console/keys",
  playground: "/playground",
  home: "/console",
  usage: "/console/usage",
  requests: "/console/requests",
  help: "/console/help",
} as const;

interface Item {
  label: string;
  href?: string;
}

interface Group {
  label: string;
  open?: boolean;
  items: readonly Item[];
}

const plain = (...labels: string[]): Item[] =>
  labels.map((label) => ({ label }));

export const SIDEBAR: readonly Group[] = [
  {
    label: "Get started",
    open: true,
    items: [
      { label: "Quickstart", href: ROUTES.quickstart },
      ...plain(
        "Create your account",
        "Using the API",
        "Choose a model",
        "Build with AI tools",
        "Install the plugin",
        "Connect the MCP",
      ),
    ],
  },
  {
    label: "Generate",
    open: true,
    items: plain(
      "Models",
      "Video",
      "Image",
      "Audio",
      "3D",
      "Upscale and HDR",
      "Inputs and uploads",
      "Outputs",
    ),
  },
  {
    label: "Build",
    open: true,
    items: plain(
      "Model Routers",
      "Workflows",
      "Recipes",
      "Characters",
      "Sample apps",
    ),
  },
  {
    label: "Run in production",
    items: plain(
      "Go-live checklist",
      "Task lifecycle",
      "Task failures",
      "Handling limits",
      "Webhooks",
    ),
  },
  {
    label: "Manage",
    items: plain(
      "Projects and environments",
      "API keys",
      "Usage and performance",
      "Pricing",
    ),
  },
  {
    label: "Policies",
    items: plain("Usage rules by model", "Data and retention", "Attribution"),
  },
];
