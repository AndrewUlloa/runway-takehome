"use client";

import { useRef, useState } from "react";
import styles from "./composer.module.css";
import { ComposerIcon } from "./icons";
import { composerButton } from "./variants";

export function AccountRail({ onDismiss }: { onDismiss: () => void }) {
  const [visible, setVisible] = useState(true);
  const [choosing, setChoosing] = useState(false);
  const [account, setAccount] = useState("");
  const actionRef = useRef<HTMLButtonElement>(null);
  const closeChooser = () => {
    setChoosing(false);
    actionRef.current?.focus();
  };

  return (
    <div
      aria-hidden={!visible}
      className={styles.railShell}
      data-visible={visible}
      inert={!visible}
      onKeyDown={(event) => {
        if (event.key === "Escape" && choosing) {
          event.preventDefault();
          closeChooser();
        }
      }}
    >
      <div className={styles.railClip}>
        <aside aria-label="Creative account invitation" className={styles.rail}>
          <div className="flex min-w-0 items-center gap-2">
            <button
              aria-controls="composer-account-options"
              aria-expanded={choosing}
              className="flex min-w-0 flex-1 items-center gap-3 rounded-control p-1 text-left text-sm"
              onClick={() => setChoosing(!choosing)}
              ref={actionRef}
              type="button"
            >
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-control border border-line bg-panel text-accent"
              >
                <ComposerIcon name="image" />
              </span>
              <span className="min-w-0">
                <span className="block font-medium">
                  {account || "Bring your references together"}
                </span>
                <span className="block text-xs text-muted">
                  {account
                    ? "Selected for this local demo"
                    : "Connect a creative account · local demo"}
                </span>
              </span>
            </button>
            <button
              aria-label="Dismiss account invitation"
              className={composerButton({ icon: true })}
              onClick={() => {
                onDismiss();
                setChoosing(false);
                setVisible(false);
              }}
              type="button"
            >
              <ComposerIcon name="close" />
            </button>
          </div>
          {choosing && (
            <section
              aria-label="Choose a demo account"
              className="mt-3 rounded-control border border-line bg-panel p-3"
              id="composer-account-options"
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  event.preventDefault();
                  closeChooser();
                }
              }}
            >
              <p className="mb-3 text-xs text-muted">
                Choose a sample account. This only changes the local preview.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Demo studio", "Demo ad account"].map((name) => (
                  <button
                    className={composerButton({ intent: "outline" })}
                    key={name}
                    onClick={() => {
                      setAccount(name);
                      closeChooser();
                    }}
                    type="button"
                  >
                    {name}
                  </button>
                ))}
                <button
                  className={composerButton()}
                  onClick={closeChooser}
                  type="button"
                >
                  Cancel
                </button>
              </div>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
}
