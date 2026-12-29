import { Tooltip as Base } from "@base-ui/react/tooltip";
import type { ReactElement } from "react";
import { COLLISION_PADDING, layer } from "./menu-styles";

/** Names an icon button on hover and keyboard focus. Touch screens never show
 * it, so the button needs the same words in its own label. */
export function Tooltip({
  text,
  shortcut,
  children,
}: {
  text: string;
  shortcut?: string;
  children: ReactElement;
}) {
  return (
    <Base.Root>
      <Base.Trigger delay={400} render={children} />
      <Base.Portal>
        <Base.Positioner
          className={layer}
          collisionPadding={COLLISION_PADDING}
          sideOffset={6}
        >
          <Base.Popup
            className="flex max-w-65 gap-2 rounded-lg border border-border-strong bg-bg-elevated px-3 py-2 text-secondary text-text-primary transition-[opacity,scale] duration-(--duration-fast) ease-standard [box-shadow:var(--shadow-lg)] data-ending-style:scale-97 data-ending-style:opacity-0 data-starting-style:scale-97 data-starting-style:opacity-0"
            data-slot="tooltip"
          >
            {text}
            {shortcut && <span className="text-text-tertiary">{shortcut}</span>}
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}
