import { ROUTES } from "@repo/shared/content/links";
import { type Lang, localPath } from "@repo/shared/content/locales";
import { navLabel, translator } from "@repo/shared/content/translate";
import {
  Activity,
  Building2,
  ChartColumn,
  CircleCheck,
  CircleQuestionMark,
  CreditCard,
  Gauge,
  House,
  KeyRound,
  Layers,
  List,
  Lock,
  type LucideIcon,
  Settings,
  Shield,
  Users,
  Waypoints,
  Webhook,
} from "lucide-react";
import type { ReactNode } from "react";
import { NavLink } from "./NavLink";

// Items without an href belong to the full console, so they are plain text.
const GROUPS: readonly {
  label: string;
  team?: string;
  items: readonly {
    label: string;
    Icon: LucideIcon;
    href?: string;
    team?: boolean;
  }[];
}[] = [
  {
    label: "Project",
    items: [
      { label: "Home", Icon: House, href: ROUTES.console },
      { label: "API keys", Icon: KeyRound, href: ROUTES.keys },
      { label: "Usage", Icon: ChartColumn, href: ROUTES.usage },
      { label: "Performance", Icon: Activity, href: ROUTES.performance },
      { label: "Requests", Icon: List, href: ROUTES.requests },
      { label: "Webhooks", Icon: Webhook, href: ROUTES.webhooks },
      { label: "Model Routers", Icon: Waypoints, href: ROUTES.routers },
      { label: "Project settings", Icon: Settings, href: ROUTES.settings },
    ],
  },
  {
    label: "Account",
    // One person on their own never sees the word organization.
    team: "Organization",
    items: [
      { label: "Overview", Icon: Layers, href: ROUTES.overview, team: true },
      { label: "Members", Icon: Users, href: ROUTES.members, team: true },
      {
        label: "Approvals",
        Icon: CircleCheck,
        href: ROUTES.approvals,
        team: true,
      },
      { label: "Billing", Icon: CreditCard, href: ROUTES.credits },
      { label: "Limits", Icon: Gauge, href: ROUTES.limits },
      { label: "Policy", Icon: Shield, href: ROUTES.policy },
      { label: "Security", Icon: Lock, href: ROUTES.security, team: true },
      {
        label: "Organization settings",
        Icon: Building2,
        href: ROUTES.organization,
        team: true,
      },
    ],
  },
];

const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;

/** `children` sits at the foot. */
export function Sidebar({
  lang,
  children,
}: {
  lang: Lang;
  children?: ReactNode;
}) {
  const t = translator(lang);
  return (
    <>
      {GROUPS.map(({ label, team, items }) => (
        <div className="nav-group" key={label}>
          <p className="nav-heading">
            {team ? (
              <>
                <span data-without="team">{t(label)}</span>
                <span data-needs="team">{t(team)}</span>
              </>
            ) : (
              t(label)
            )}
          </p>
          <ul>
            {items.map(({ label, Icon, href, team }) => {
              const content = (
                <>
                  <Icon {...icon} />
                  <span className="nav-label">{navLabel(label, lang)}</span>
                </>
              );
              // Only an organization has these. The styles show them, so they are
              // in place before the app has read the account.
              const needs = href === ROUTES.overview ? "projects" : "team";
              return (
                <li data-needs={team && needs} key={label}>
                  {href ? (
                    <NavLink href={localPath(href, lang)}>{content}</NavLink>
                  ) : (
                    <span className="nav-item">{content}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <div className="nav-foot">
        <NavLink href={localPath(ROUTES.help, lang)}>
          <CircleQuestionMark {...icon} />
          <span className="nav-label">{t("Help")}</span>
        </NavLink>
        {children}
      </div>
    </>
  );
}
