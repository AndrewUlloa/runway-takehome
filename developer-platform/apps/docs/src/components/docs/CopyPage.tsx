import { CopyButton } from "@repo/shared/CopyButton";
import { useText, type Words } from "@repo/shared/content/text";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@repo/shared/ui/dropdown-menu";
import { ChevronDown, FileText } from "lucide-react";

/** Copies the page as Markdown. The menu opens the same file. */
export function CopyPage({
  markdown,
  href,
  words,
}: {
  markdown: string;
  href: string;
  words?: Words;
}) {
  const { t } = useText(words);
  return (
    <div className="split inline-flex">
      <CopyButton
        label={t("Copy for LLMs")}
        size="split-start"
        text={markdown}
        variant="secondary"
        words={words}
      >
        {t("Copy for LLMs")}
      </CopyButton>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={t("More ways to use this page")}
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
            {t("View as Markdown")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
