import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/releases/*.jpg",
  { eager: true },
);

/** The card image of a post. imagery/ draws it. */
export function artOf(slug: string) {
  const file = files[`../assets/releases/${slug}.jpg`];
  if (!file) throw new Error(`Missing src/assets/releases/${slug}.jpg`);
  return file.default;
}
