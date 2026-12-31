// Lets another part of the page open search, with a question filled in.

type Show = (question: string) => void;
let show: Show | undefined;

export const openSearch: Show = (question) => show?.(question);

/** The search dialog calls this. Returns a cleanup. */
export function onOpenSearch(next: Show) {
  show = next;
  return () => {
    if (show === next) show = undefined;
  };
}
