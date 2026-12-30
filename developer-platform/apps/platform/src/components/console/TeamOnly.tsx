"use client";

import { isTeam } from "@repo/shared/sim/organization";
import { useDemo } from "@repo/shared/sim/use-demo";
import type { ReactNode } from "react";

/** Shows what only an organization has. The example account is one, and so is an
 * account that a second person joined. */
export const TeamOnly = ({
  children,
  otherwise = null,
}: {
  children: ReactNode;
  otherwise?: ReactNode;
}) => {
  const state = useDemo();
  return state && isTeam(state) ? children : otherwise;
};
