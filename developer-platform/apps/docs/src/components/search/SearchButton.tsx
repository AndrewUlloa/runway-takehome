import { useText, type Words } from "@repo/shared/content/text";
import { Button } from "@repo/shared/ui/button";
import { openSearch } from "./open";

/** Opens search from the page itself. */
export function SearchButton({ words }: { words?: Words }) {
  const { t } = useText(words);
  return (
    <Button onClick={() => openSearch("")} size="lg" variant="primary">
      {t("Search the docs")}
    </Button>
  );
}
