"use client";

import { localized } from "@repo/shared/content/text";
import { useEffect, useRef } from "react";
import { Keys } from "../Keys";
import { useAccount } from "../use-account";
import { useQuery } from "../use-query";
import { KeyDetail } from "./KeyDetail";

/** The list, or one key at `?key=`. */
export const KeyPages = localized(function KeyPages() {
  const id = useQuery().get("key");
  const state = useAccount();
  const from = useRef<string>(undefined);

  // Back on the list, focus goes to the key the person came from.
  useEffect(() => {
    if (id) from.current = id;
    else if (from.current) {
      const key = from.current;
      from.current = undefined;
      (
        document.getElementById(`key-${key}`) ??
        document.getElementById(`more-${key}`) ??
        // A disabled key has no menu.
        document.getElementById("create-key")
      )?.focus();
    }
  }, [id]);

  if (!id) return <Keys />;
  return state && <KeyDetail id={id} key={id} state={state} />;
});
