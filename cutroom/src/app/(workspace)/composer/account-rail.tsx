"use client";

import { useState } from "react";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "../../../components/ui/popover";
import styles from "./composer.module.css";
import { ComposerIcon } from "./icons";
import { composerButton } from "./variants";

export function AccountRail({
  visible,
  onDismiss,
}: {
  visible: boolean;
  onDismiss: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [account, setAccount] = useState("");

  return (
    <div
      aria-hidden={!visible}
      className={styles.railShell}
      data-visible={visible}
      inert={!visible}
    >
      <div className={styles.railClip}>
        <aside aria-label="Creative account invitation" className={styles.rail}>
          <Popover open={visible && open} onOpenChange={setOpen}>
            <PopoverTrigger className={styles.railAction}>
              <span aria-hidden="true" className={styles.railIcon}>
                <ComposerIcon name="image" />
              </span>
              <span className="min-w-0">
                <span className="block font-medium">
                  {account || "Connect an account"}
                </span>
                <span className="block text-xs text-muted">
                  {account
                    ? "Demo account selected"
                    : "Choose a sample workspace for your references"}
                </span>
              </span>
            </PopoverTrigger>
            <PopoverContent
              align="start"
              className="grid w-64 gap-2"
              side="bottom"
            >
              <PopoverTitle className="font-medium">
                Connect an account
              </PopoverTitle>
              <PopoverDescription className="text-xs text-muted">
                Select a sample account for this local demo.
              </PopoverDescription>
              {["Demo studio", "Demo ad account"].map((name) => (
                <PopoverClose
                  className={composerButton({
                    intent: account === name ? "accent" : "outline",
                  })}
                  key={name}
                  onClick={() => setAccount(name)}
                >
                  {name}
                </PopoverClose>
              ))}
              <PopoverClose className={composerButton()}>Cancel</PopoverClose>
            </PopoverContent>
          </Popover>
          <button
            aria-label="Dismiss account invitation"
            className={composerButton({ icon: true })}
            onClick={() => {
              setOpen(false);
              onDismiss();
            }}
            type="button"
          >
            <ComposerIcon name="close" />
          </button>
        </aside>
      </div>
    </div>
  );
}
