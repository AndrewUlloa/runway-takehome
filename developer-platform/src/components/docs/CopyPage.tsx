import { ChevronDown, FileText } from "lucide-react";
import { CopyButton } from "../CopyButton";
import { buttonVariants } from "../ui/button-variants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

/** Copies the page as Markdown. The menu opens the same file. */
export function CopyPage({
  markdown,
  href,
}: {
  markdown: string;
  href: string;
}) {
  return (
    <div className="split inline-flex">
      <CopyButton
        label="Copy for LLMs"
        size="split-start"
        text={markdown}
        variant="secondary"
      >
        Copy for LLMs
      </CopyButton>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label="More ways to use this page"
          className={buttonVariants({
            variant: "secondary",
            size: "split-end",
          })}
          data-slot="button"
        >
          <ChevronDown aria-hidden size={16} strokeWidth={1.5} />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem render={<a href={href} />}>
            <FileText aria-hidden size={16} strokeWidth={1.5} />
            View as Markdown
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
