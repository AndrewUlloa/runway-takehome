import { Github } from "lucide-react";
import type { ComponentProps } from "react";
import { REPOSITORY } from "../content/site";
import type { Translate } from "../content/translate";
import { cn } from "../lib/utils";
import { buttonVariants } from "./ui/button-variants";

/** The way to this site's code, beside the globe. A menu can render it as one
 * of its items. */
export function SourceLink({
  t,
  className,
  ...props
}: { t: Translate } & Omit<ComponentProps<"a">, "children" | "href">) {
  return (
    <a
      data-slot="button"
      {...props}
      className={cn(buttonVariants({ size: "icon" }), "flex-none", className)}
      href={REPOSITORY}
      rel="noreferrer"
      target="_blank"
    >
      <Github aria-hidden size={16} strokeWidth={1.5} />
      <span className="visually-hidden">
        {t("Source code on GitHub")} {t("(opens in a new tab)")}
      </span>
    </a>
  );
}
