"use client";

import { ROUTES } from "@repo/shared/content/links";
import { LANGS, LOCALES, localPath } from "@repo/shared/content/locales";
import { localized, useText } from "@repo/shared/content/text";
import { setTheme, THEMES, useTheme } from "@repo/shared/content/theme";
import { cn } from "@repo/shared/lib/utils";
import { loadSample } from "@repo/shared/sim/console/load-sample";
import { logOut } from "@repo/shared/sim/log-out";
import {
  isTeam,
  organizationOf,
  peopleOf,
  viewerOf,
} from "@repo/shared/sim/organization";
import { startOver } from "@repo/shared/sim/start-over";
import { SAMPLE_PERSON } from "@repo/shared/sim/store";
import { updateDemo, useDemo } from "@repo/shared/sim/use-demo";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@repo/shared/ui/dropdown-menu";
import {
  ChartColumn,
  ChevronsUpDown,
  Gift,
  LogOut,
  Mail,
  RotateCcw,
} from "lucide-react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { useState } from "react";

interface Props {
  /** In the phone menu, which has its own theme control. */
  phone?: boolean;
}

/** The person at the foot of the side navigation. */
export const AccountMenu = localized(function AccountMenu({ phone }: Props) {
  const { lang, t, to } = useText();
  const page = useSelectedLayoutSegment();
  const theme = useTheme();
  const state = useDemo();
  const person = state ? viewerOf(state).name : SAMPLE_PERSON;
  const [panel, setPanel] = useState<HTMLElement | null>(null);
  return (
    <DropdownMenu
      onOpenChange={() => setPanel(document.getElementById("menu"))}
    >
      <DropdownMenuTrigger
        className={
          phone
            ? cn(
                buttonVariants({ size: "lg", variant: "secondary" }),
                "min-w-0 flex-1 md:max-w-76",
              )
            : "nav-item"
        }
        data-slot="button"
      >
        <span aria-hidden className="avatar">
          {person.split(" ").map(([initial]) => initial)}
        </span>
        <span className={phone ? "flex-1 truncate text-start" : "nav-label"}>
          {person}
        </span>
        {phone && <ChevronsUpDown aria-hidden size={16} strokeWidth={1.5} />}
      </DropdownMenuTrigger>
      {/* The phone menu covers everything outside it, so this opens inside. */}
      <DropdownMenuContent
        align="start"
        container={phone ? panel : undefined}
        side="top"
      >
        {state?.account && (
          <>
            <DropdownMenuItem render={<Link href={to(ROUTES.emails)} />}>
              <Mail aria-hidden size={16} strokeWidth={1.5} />
              {t("Email settings")}
            </DropdownMenuItem>
            <DropdownMenuItem render={<Link href={to(ROUTES.gifts)} />}>
              <Gift aria-hidden size={16} strokeWidth={1.5} />
              {t("Gifts")}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        )}
        {/* Lets a visitor see what each role sees. */}
        {state && isTeam(state) && (
          <>
            <DropdownMenuRadioGroup
              label={t("Use this demo as")}
              onChange={(viewer) =>
                updateDemo((current) => ({
                  ...current,
                  organization: { ...organizationOf(current), viewer },
                }))
              }
              options={peopleOf(state).map(({ name, email }) => ({
                value: email,
                label: name,
              }))}
              value={viewerOf(state).email}
            />
            <DropdownMenuSeparator />
          </>
        )}
        {!phone && (
          <>
            <DropdownMenuRadioGroup
              label={t("Theme")}
              onChange={setTheme}
              options={THEMES.map(({ value, label }) => ({
                value,
                label: t(label),
              }))}
              value={theme}
            />
            <DropdownMenuSeparator />
          </>
        )}
        <DropdownMenuRadioGroup
          label={t("Language")}
          onChange={(next) =>
            location.assign(
              localPath(page ? `/console/${page}` : ROUTES.console, next),
            )
          }
          options={LANGS.map((value) => ({
            value,
            label: LOCALES[value].name,
            lang: LOCALES[value].html,
          }))}
          value={lang}
        />
        <DropdownMenuSeparator />
        {state?.account && !state.sample && (
          <DropdownMenuItem
            onClick={() => updateDemo((current) => loadSample(current))}
          >
            <ChartColumn aria-hidden size={16} strokeWidth={1.5} />
            {t("Show sample activity")}
          </DropdownMenuItem>
        )}
        <DropdownMenuItem onClick={() => startOver(ROUTES.home)}>
          <RotateCcw aria-hidden size={16} strokeWidth={1.5} />
          {t("Start the demo over")}
        </DropdownMenuItem>
        {state?.account && (
          <DropdownMenuItem onClick={() => logOut(to(ROUTES.logIn))}>
            <LogOut aria-hidden size={16} strokeWidth={1.5} />
            {t("Log out")}
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
});
