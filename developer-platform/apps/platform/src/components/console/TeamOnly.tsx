"use client";

import { isTeam } from "@repo/shared/sim/organization";
import { useDemo } from "@repo/shared/sim/use-demo";
import type { ReactNode } from "react";
import { overviewOf } from "./team/roles";

/** Shows what only an organization has. The example account is one, and so is an
 * account that a second person joined. */
export const TeamOnly = ({
  children,
  otherwise = null,
  compares,
}: {
  children: ReactNode;
  otherwise?: ReactNode;
  /** For Overview, which needs more than one project. */
  compares?: boolean;
}) => {
  const state = useDemo();
  return state && isTeam(state) && !(compares && overviewOf(state) === "one")
    ? children
    : otherwise;
};
