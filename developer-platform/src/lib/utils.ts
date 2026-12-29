import { type ClassValue, clsx } from "clsx";

/** Joins class names. It doesn't settle conflicts, so change a component's
 * look with a variant and not with a second class for the same property. */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
