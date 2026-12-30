"use client";

import { startShell } from "@repo/shared/lib/shell-behavior";
import { useEffect } from "react";

export function ShellBehavior() {
  useEffect(startShell, []);
  return null;
}
