// The sidebar, and the pages this demo contains. An item whose page doesn't
// exist yet is shown as plain text, so nothing leads to a dead page.

export const ROUTES = {
  home: "/",
  quickstart: "/guides/quickstart",
  setup: "/guides/setup",
  models: "/guides/models",
  signUp: "/sign-up",
  logIn: "/log-in",
  companyLogIn: "/log-in/company",
  resetPassword: "/reset-password",
  support: "/support",
  credits: "/console/billing",
  keys: "/console/keys",
  playground: "/playground",
  compare: "/playground/compare",
  history: "/playground/history",
  shared: "/playground/shared",
  decision: "/playground/shared/decision",
  import: "/playground/import",
  gifts: "/playground/gifts",
  idCheck: "/playground/id-check",
  releases: "/releases",
  changelog: "/changelog",
  console: "/console",
  usage: "/console/usage",
  performance: "/console/performance",
  requests: "/console/requests",
  routers: "/console/routers",
  settings: "/console/settings",
  security: "/console/security",
  contract: "/console/contract",
  enterprise: "/console/enterprise",
  members: "/console/members",
  overview: "/console/overview",
  approvals: "/console/approvals",
  organization: "/console/organization",
  join: "/organization/join",
  left: "/organization/left",
  limits: "/console/limits",
  status: "/console/status",
  retiring: "/console/retiring",
  policy: "/console/policy",
  webhooks: "/console/webhooks",
  terms: "/console/terms",
  emails: "/console/emails",
  exports: "/console/exports",
  help: "/console/help",
} as const;

/** Runway's own, on another site. */
export const HELP_CENTER = "https://help.runwayml.com/";

export interface NavItem {
  /** Its name anywhere on the site, such as in search or "Next". */
  label: string;
  path: string;
  /** Runway's name for it in the sidebar, when that only makes sense there. */
  inSidebar?: string;
  /** Not a docs page, so it has no place in the reading order. */
  isShortcut?: boolean;
  /** Makes this a section that opens in place, with its own page first.
   * Nothing goes deeper than group, section and page. */
  items?: readonly NavItem[];
}

export const isExternal = (path: string) => path.startsWith("https://");

export interface NavGroup {
  label: string;
  items: readonly NavItem[];
}

export const SIDEBAR: readonly NavGroup[] = [
  {
    label: "Get started",
    items: [
      { label: "Quickstart", path: "/guides/quickstart" },
      { label: "Create your account", path: "/guides/setup" },
      { label: "Using the API", path: "/guides/using-the-api" },
      { label: "Authentication", path: "/guides/authentication" },
      { label: "Choose a model", path: "/guides/choose-a-model" },
      { label: "Build with AI tools", path: "/guides/ai-tools" },
      {
        label: "Install the plugin",
        path: "/guides/plugin",
        inSidebar: "Install the plugin (recommended)",
      },
      { label: "Connect the MCP only", path: "/guides/mcp" },
      { label: "Playground", path: ROUTES.playground, isShortcut: true },
    ],
  },
  {
    label: "Generate",
    items: [
      { label: "Models", path: "/guides/models" },
      { label: "Model availability", path: "/guides/model-availability" },
      { label: "Video", path: "/guides/video" },
      { label: "Image", path: "/guides/image" },
      { label: "Audio", path: "/guides/audio" },
      { label: "3D", path: "/guides/3d" },
      { label: "Upscale and HDR", path: "/guides/upscale-hdr" },
      { label: "Professional outputs", path: "/guides/professional-outputs" },
      { label: "Inputs", path: "/assets/inputs" },
      { label: "Uploads", path: "/assets/uploads" },
      { label: "Outputs", path: "/assets/outputs" },
    ],
  },
  {
    label: "Build",
    items: [
      {
        label: "Model Routers",
        path: "/model-routers",
        items: [
          {
            label: "Configuring a Model Router",
            path: "/model-routers/configuration",
            inSidebar: "Configuration",
          },
          {
            label: "Generating through a Model Router",
            path: "/model-routers/generating",
            inSidebar: "Generating",
          },
        ],
      },
      {
        label: "Workflows",
        path: "/workflows",
        items: [
          {
            label: "Publishing a Workflow",
            path: "/workflows/publishing",
            inSidebar: "Publishing",
          },
          {
            label: "Running a Workflow",
            path: "/workflows/running",
            inSidebar: "Running",
          },
        ],
      },
      {
        label: "Recipes",
        path: "/recipes",
        items: [
          { label: "Product Ad", path: "/recipes/product-ad" },
          { label: "Product Swap", path: "/recipes/product-swap" },
          { label: "Product UGC", path: "/recipes/product-ugc" },
          { label: "Multi-Shot Video", path: "/recipes/multi-shot-video" },
          { label: "Ad Localization", path: "/recipes/ad-localization" },
          {
            label: "Marketing Stock Image",
            path: "/recipes/marketing-stock-image",
          },
          {
            label: "Product Campaign Image",
            path: "/recipes/product-campaign-image",
          },
          {
            label: "Reference media guidelines",
            path: "/recipes/reference-media",
          },
        ],
      },
      {
        label: "Characters",
        path: "/characters",
        items: [
          {
            label: "Characters quickstart",
            path: "/characters/quickstart",
            inSidebar: "Quickstart",
          },
          { label: "Custom Avatars", path: "/characters/create-your-own" },
          { label: "Core Concepts", path: "/characters/concepts" },
          {
            label: "Building Your Integration",
            path: "/characters/integration",
          },
          { label: "Embedded Widget", path: "/characters/widget" },
          { label: "Knowledge Base", path: "/characters/documents" },
          { label: "Custom Voices", path: "/characters/custom-voice" },
          { label: "Tool calling", path: "/characters/tools" },
          { label: "Client tools", path: "/characters/tools/client-tools" },
          { label: "Server tools", path: "/characters/tools/server-tools" },
          {
            label: "Tool best practices",
            path: "/characters/tools/best-practices",
          },
          { label: "Tool reference", path: "/characters/tools/reference" },
          { label: "Video Meeting", path: "/characters/video-meeting" },
          { label: "Camera and Screen Sharing", path: "/characters/screens" },
          { label: "LiveKit Agents", path: "/characters/livekit" },
          { label: "ElevenLabs Agents", path: "/characters/elevenlabs" },
          {
            label: "Characters troubleshooting",
            path: "/characters/troubleshooting",
            inSidebar: "Troubleshooting",
          },
          {
            label: "SDK on GitHub",
            path: "https://github.com/runwayml/avatars-sdk-react",
            isShortcut: true,
          },
        ],
      },
      {
        label: "Sample Apps",
        path: "/sample-apps",
        items: [
          {
            label: "Web app: Hair makeover",
            path: "https://github.com/runwayml/hair-makeover-api-demo",
            isShortcut: true,
          },
          {
            label: "Chrome extension: Generate video from any image",
            path: "https://github.com/runwayml/chrome-extension-tutorial",
            isShortcut: true,
          },
          {
            label: "Chrome extension: Virtual try on",
            path: "https://github.com/runwayml/try-on-chrome-extension",
            isShortcut: true,
          },
          {
            label: "Figma plugin: Image and Video Generator",
            path: "https://github.com/runwayml/figma-plugin",
            isShortcut: true,
          },
        ],
      },
    ],
  },
  {
    label: "Run in production",
    items: [
      { label: "Go-live checklist", path: "/guides/go-live" },
      { label: "Task lifecycle", path: "/guides/task-lifecycle" },
      { label: "Task failures", path: "/errors/task-failures" },
      { label: "HTTP Errors", path: "/errors/errors" },
      { label: "Handling limits", path: "/guides/limits" },
      { label: "Webhooks", path: "/guides/webhooks" },
      { label: "Troubleshooting", path: "/errors/troubleshooting" },
      { label: "SDKs", path: "/api-details/sdks" },
      { label: "Usage tiers", path: "/usage/tiers" },
      {
        label: "API versions",
        path: "/api-details/versioning",
        items: [
          {
            label: "Version 2024-11-06",
            path: "/api-details/versions/2024-11-06",
          },
          { label: "Changelog", path: ROUTES.changelog, isShortcut: true },
        ],
      },
    ],
  },
  {
    label: "Manage",
    items: [
      {
        label: "Projects and environments",
        path: "/guides/projects-and-environments",
      },
      { label: "Projects and roles", path: "/usage/organizations-and-roles" },
      { label: "API keys", path: "/guides/api-keys" },
      { label: "Usage and performance", path: "/guides/usage-and-performance" },
      { label: "Request tags", path: "/usage/request-tags" },
      { label: "Pricing", path: "/guides/pricing" },
      { label: "Autobilling", path: "/usage/autobilling" },
      { label: "Workspace reporting", path: "/usage/workspace-reporting" },
      { label: "AWS Marketplace", path: "/usage/aws-marketplace" },
      { label: "Enterprise", path: "/guides/enterprise" },
    ],
  },
  {
    label: "Policies",
    items: [
      { label: "Usage rules by model", path: "/policies/usage-rules" },
      { label: "Content moderation", path: "/api-details/moderation" },
      { label: "Attribution", path: "/usage/attribution" },
      { label: "Data and retention", path: "/policies/data-and-retention" },
      { label: "Warnings and appeals", path: "/policies/warnings-and-appeals" },
    ],
  },
];

/** Every docs page of the sidebar in reading order, with the names above it. */
export const flatNav = (groups: readonly NavGroup[] = SIDEBAR) =>
  groups
    .flatMap((group) =>
      group.items.flatMap((item) => [
        { ...item, trail: [group.label] },
        ...(item.items ?? []).map((sub) => ({
          ...sub,
          trail: [group.label, item.label],
        })),
      ]),
    )
    .filter(({ isShortcut }) => !isShortcut);
