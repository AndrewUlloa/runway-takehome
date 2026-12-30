"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import type { ReactNode } from "react";

/** A link between console pages, which keeps the frame around them in place.
 * It reads the page from the layout and not from the address, because English
 * addresses leave out the language that the route has. */
export function NavLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  const page = useSelectedLayoutSegment();
  return (
    <Link
      aria-current={href.endsWith(`/${page}`) ? "page" : undefined}
      className="nav-item"
      href={href}
    >
      {children}
    </Link>
  );
}
