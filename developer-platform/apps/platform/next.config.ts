import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const PAGES = [
  // Listed apart: with an empty path, Vercel looks for the prefetch data of
  // "/en/playground/" and answers 404.
  "playground",
  "playground/:path+",
  "share/:id",
  "gift/:code",
  "sign-up",
  "log-in",
  "log-in/company",
  "reset-password",
  "support",
  "console",
  "console/keys",
  "console/usage",
  "console/performance",
  "console/requests",
  "console/billing",
  "console/routers",
  "console/settings",
  "console/security",
  "console/contract",
  "console/enterprise",
  "console/members",
  "console/overview",
  "console/approvals",
  "console/organization",
  "organization/:page",
  "console/limits",
  "console/status",
  "console/retiring",
  "console/policy",
  "console/webhooks",
  "console/terms",
  "console/emails",
  "console/exports",
  "console/help",
];

/** The workspace, which has its own lockfile inside Cutroom's repository. */
const root = fileURLToPath(new URL("../..", import.meta.url));

const nextConfig: NextConfig = {
  agentRules: false,
  allowedDevOrigins: ["127.0.0.1"],
  devIndicators: false,
  // The root layout needs a language, which an unknown address may not have.
  experimental: { globalNotFound: true },
  outputFileTracingRoot: root,
  poweredByHeader: false,
  transpilePackages: ["@repo/shared"],
  turbopack: { root },
  // English has no language in its address, and every route has one.
  redirects: async () => [
    { source: "/en/:path*", destination: "/:path*", permanent: true },
  ],
  rewrites: async () =>
    PAGES.map((page) => ({ source: `/${page}`, destination: `/en/${page}` })),
};

export default nextConfig;
