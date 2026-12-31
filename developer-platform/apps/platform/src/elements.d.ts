import type { HTMLAttributes } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      /** Drawn by a script in the page head. See content/first-paint.ts. */
      "page-outline": HTMLAttributes<HTMLElement>;
    }
  }
}
