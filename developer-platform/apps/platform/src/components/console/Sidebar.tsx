import { ROUTES } from "@repo/shared/content/links";
import { type Lang, localPath } from "@repo/shared/content/locales";
import { translator } from "@repo/shared/content/translate";
import {
  ChartColumn,
  CircleQuestionMark,
  CreditCard,
  House,
  KeyRound,
  List,
  Settings,
  Waypoints,
} from "lucide-react";
import type { ReactNode } from "react";
import { NavLink } from "./NavLink";

// Items without an href belong to the full console, so they are plain text.
const GROUPS = [
  {
    label: "Project",
    items: [
      { label: "Home", Icon: House, href: ROUTES.console },
      { label: "API keys", Icon: KeyRound, href: ROUTES.keys },
      { label: "Usage", Icon: ChartColumn, href: ROUTES.usage },
      { label: "Requests", Icon: List, href: ROUTES.requests },
      { label: "Model Routers", Icon: Waypoints, href: ROUTES.routers },
      { label: "Project settings", Icon: Settings, href: ROUTES.settings },
    ],
  },
  {
    label: "Account",
    items: [{ label: "Billing", Icon: CreditCard, href: ROUTES.credits }],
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
      {GROUPS.map(({ label, items }) => (
        <div className="nav-group" key={label}>
          <p className="nav-heading">{t(label)}</p>
          <ul>
            {items.map(({ label, Icon, href }) => {
              const content = (
                <>
                  <Icon {...icon} />
                  <span className="nav-label">{t(label)}</span>
                </>
              );
              return (
                <li key={label}>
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
