import { CopyButton } from "@repo/shared/CopyButton";
import { absolute } from "@repo/shared/content/site";
import { useText, type Words } from "@repo/shared/content/text";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@repo/shared/ui/dropdown-menu";
import { ArrowUpRight, ChevronDown, Copy, FileText, Link } from "lucide-react";
import { useRef } from "react";
import { MCP_LINK, NotOpened, useOpened } from "./Cursor";

const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;

/** Copies the page as Markdown. The menu has every other way to use it. */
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
  const split = useRef<HTMLDivElement>(null);
  const more = useRef<HTMLButtonElement>(null);
  const cursor = useOpened();
  const ask = encodeURIComponent(
    t("Read {address} so I can ask you about it.", { address: absolute(href) }),
  );
  return (
    <div className="split inline-flex" ref={split}>
      <CopyButton
        label={t("Copy for LLMs")}
        size="split-start"
        text={markdown}
        variant="outline"
        words={words}
      >
        {t("Copy for LLMs")}
      </CopyButton>
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={t("More ways to use this page")}
          className={buttonVariants({ variant: "outline", size: "split-end" })}
          data-slot="button"
          ref={more}
        >
          <ChevronDown {...icon} />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          anchor={split}
          closeLabel={t("Close")}
          sheet={t("Use this page")}
        >
          {/* The button beside the menu then says that it copied. */}
          <DropdownMenuItem
            onClick={() => split.current?.querySelector("button")?.click()}
          >
            <Copy {...icon} />
            {t("Copy page as Markdown")}
          </DropdownMenuItem>
          <DropdownMenuItem render={<a href={href} />}>
            <FileText {...icon} />
            {t("View as Markdown")}
          </DropdownMenuItem>
          {[
            { label: t("Open in ChatGPT"), to: "https://chatgpt.com/?q=" },
            { label: t("Open in Claude"), to: "https://claude.ai/new?q=" },
          ].map(({ label, to }) => (
            <DropdownMenuItem
              key={to}
              render={
                <a href={`${to}${ask}`} rel="noreferrer" target="_blank" />
              }
            >
              <ArrowUpRight {...icon} />
              {label}
            </DropdownMenuItem>
          ))}
          <DropdownMenuItem
            onClick={cursor.watch}
            render={<a href={MCP_LINK} />}
          >
            <Link {...icon} />
            {t("Connect to Cursor")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {cursor.failed && (
        <NotOpened onClose={cursor.reset} opener={more} words={words} />
      )}
    </div>
  );
}
