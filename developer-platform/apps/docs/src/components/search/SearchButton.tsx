import { Button } from "@repo/shared/ui/button";
import { openSearch } from "./open";

/** Opens search from the page itself. */
export const SearchButton = () => (
  <Button onClick={() => openSearch("")} size="lg" variant="primary">
    Search the docs
  </Button>
);
