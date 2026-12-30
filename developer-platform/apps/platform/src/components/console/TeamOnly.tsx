"use client";

import { useDemo } from "@repo/shared/sim/use-demo";
import type { ReactNode } from "react";

/** Shows what only an organization has. The example account is one. */
export const TeamOnly = ({
  children,
  otherwise = null,
}: {
  children: ReactNode;
  otherwise?: ReactNode;
}) => (useDemo()?.sample ? children : otherwise);
