import { Menu } from "@base-ui/react/menu";
import { ChevronDown, FileText } from "lucide-react";
import { CopyButton } from "../CopyButton";

/** Copies the page as Markdown. The menu opens the same file. */
export function CopyPage({
  markdown,
  href,
}: {
  markdown: string;
  href: string;
}) {
  return (
    <div className="split">
      <CopyButton label="Copy for LLMs" text={markdown} variant="secondary">
        Copy for LLMs
      </CopyButton>
      <Menu.Root>
        <Menu.Trigger
          aria-label="More ways to use this page"
          className="button split-menu"
          data-variant="secondary"
        >
          <ChevronDown aria-hidden size={16} strokeWidth={1.5} />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner align="end" className="menu-layer" sideOffset={8}>
            <Menu.Popup className="menu">
              <Menu.Item className="menu-item" render={<a href={href} />}>
                <FileText aria-hidden size={16} strokeWidth={1.5} />
                View as Markdown
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </div>
  );
}
