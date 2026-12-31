"use client";

import { ROUTES } from "@repo/shared/content/links";
import { localized, useText } from "@repo/shared/content/text";
import { cn } from "@repo/shared/lib/utils";
import { SourceLink } from "@repo/shared/SourceLink";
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
import { ThemeMenuSwitch } from "@repo/shared/ThemeMenuSwitch";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuIconItem,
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
import { useState } from "react";
import { PageLanguageSubmenu } from "../PageLanguageMenu";

interface Props {
  /** In the phone menu, which has its own theme control. */
  phone?: boolean;
}

/** The person at the foot of the side navigation. */
export const AccountMenu = localized(function AccountMenu({ phone }: Props) {
  const { t, to } = useText();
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
                "min-w-0 flex-[1_1_10rem] md:max-w-76",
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
            <div className="flex items-center pe-2">
              <ThemeMenuSwitch />
              <PageLanguageSubmenu />
              <DropdownMenuIconItem render={<SourceLink t={t} />} />
            </div>
            <DropdownMenuSeparator />
          </>
        )}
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
