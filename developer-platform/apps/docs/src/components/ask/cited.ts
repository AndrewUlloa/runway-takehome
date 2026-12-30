import { CITATION, type Source } from "@repo/shared/lib/ask";

export const nameOfSource = ({ title, heading }: Source) =>
  heading ? `${title}: ${heading}` : title;

/** The sources an answer cites, in order. The model can only cite sections it
 * was given, so any other number is left out. */
export function citedIn(text: string, sources: readonly Source[]) {
  const cited: Source[] = [];
  for (const [, numbers] of text.matchAll(CITATION))
    for (const number of numbers.split(",")) {
      const source = sources.find(({ id }) => id === Number(number));
      // Two sections can share one address.
      if (source && !cited.some(({ href }) => href === source.href))
        cited.push(source);
    }
  return cited;
}
