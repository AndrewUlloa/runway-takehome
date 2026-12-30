import type { ImageMetadata } from "astro";
import sharp from "sharp";

/** Enough to tell the colors and shapes apart once it is blurred. */
const WIDTH = 20;
const QUALITY = 30;

const made = new Map<string, Promise<string>>();

/**
 * A tiny blurred copy of a picture, as a CSS background that is part of the page.
 * It shows until the picture covers it, so only use it for one you can't see through.
 */
export async function placeholderOf(image: ImageMetadata): Promise<string> {
  // Astro keeps the path of the original here, and leaves it out of its types.
  if (!("fsPath" in image)) throw new Error(`No file on disk for ${image.src}`);
  return `background:${await blurOf(String(image.fsPath))} center/cover no-repeat`;
}

/** The same copy of any picture file, as a CSS `url()`. */
export function blurOf(file: string): Promise<string> {
  const known = made.get(file) ?? draw(file);
  made.set(file, known);
  return known;
}

async function draw(file: string): Promise<string> {
  const { data, info } = await sharp(file)
    .resize({ width: WIDTH })
    .webp({ quality: QUALITY, effort: 6 })
    .toBuffer({ resolveWithObject: true });
  const size = `width='${info.width}' height='${info.height}'`;
  // The blur fades out at the edges, and feFuncA makes them solid again.
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${info.width} ${info.height}' preserveAspectRatio='none'><filter id='b' x='0' y='0' width='1' height='1' color-interpolation-filters='sRGB'><feGaussianBlur stdDeviation='.7'/><feComponentTransfer><feFuncA type='discrete' tableValues='1 1'/></feComponentTransfer></filter><image ${size} filter='url(#b)' href='data:image/webp;base64,${data.toString("base64")}'/></svg>`;
  const address = svg.replace(/[<>#%]/g, encodeURIComponent);
  return `url("data:image/svg+xml,${address}")`;
}
