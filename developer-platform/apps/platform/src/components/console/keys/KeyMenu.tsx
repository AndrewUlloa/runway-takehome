import { ROUTES } from "@repo/shared/content/links";
import { useText } from "@repo/shared/content/text";
import type { ApiKey } from "@repo/shared/sim/keys";
import { rotationOf } from "@repo/shared/sim/rotation";
import { buttonVariants } from "@repo/shared/ui/button-variants";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@repo/shared/ui/dropdown-menu";
import {
  Ban,
  ChartColumn,
  Copy,
  Ellipsis,
  Eye,
  Pencil,
  RefreshCw,
} from "lucide-react";
import { useOnline } from "../../playground/hooks";
import { setQuery } from "../use-query";
import { hasExpired } from "./words";

const icon = { "aria-hidden": true, size: 16, strokeWidth: 1.5 } as const;

/** Not while it already has two keys that someone may use. */
export const canRotate = (item: ApiKey) => {
  const now = Date.now();
  const rotation = rotationOf(item, now);
  return !hasExpired(item, now) && (!rotation || rotation.copiedAt === null);
};

/** What someone can do with one key of the list. Everyone can use the items that
 * only read. */
export function KeyMenu({
  item,
  onCopied,
  onRename,
  onDisable,
}: {
  item: ApiKey;
  /** Null when the browser didn't allow it. */
  onCopied: (message: string | null) => void;
  /** These are left out for people who can't change keys. */
  onRename?: (key: ApiKey) => void;
  onDisable?: (key: ApiKey) => void;
}) {
  const { t, to } = useText();
  const online = useOnline();
  const works = item.disabledAt === null;
  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(item.id);
      onCopied(t("Key ID copied"));
    } catch {
      onCopied(null);
    }
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t("More actions for {name}", { name: item.name })}
        className={buttonVariants({ size: "icon" })}
        data-slot="button"
        id={`more-${item.id}`}
      >
        <Ellipsis {...icon} />
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onClick={() => setQuery({ key: item.id }, true)}>
          <Eye {...icon} />
          {t("See details")}
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() =>
            location.assign(
              `${to(ROUTES.usage)}?key=${encodeURIComponent(item.id)}`,
            )
          }
        >
          <ChartColumn {...icon} />
          {t("See usage")}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={copyId}>
          <Copy {...icon} />
          {t("Copy key ID")}
        </DropdownMenuItem>
        {works && onRename && (
          <DropdownMenuItem disabled={!online} onClick={() => onRename(item)}>
            <Pencil {...icon} />
            {t("Rename")}
          </DropdownMenuItem>
        )}
        {works && onDisable && canRotate(item) && (
          <DropdownMenuItem
            disabled={!online}
            onClick={() => setQuery({ key: item.id, rotate: "" }, true)}
          >
            <RefreshCw {...icon} />
            {t("Rotate")}
          </DropdownMenuItem>
        )}
        {works && onDisable && (
          <DropdownMenuItem
            disabled={!online}
            onClick={() => onDisable(item)}
            variant="destructive"
          >
            <Ban {...icon} />
            {t("Disable")}
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
