import { cva } from "class-variance-authority";
import Link from "next/link";

const productLink = cva(
  "flex min-h-7 min-w-0 flex-auto items-center justify-center rounded-control px-3.5 text-sm leading-(--workspace-nav-line-height) transition-colors hover:bg-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-accent focus-visible:-outline-offset-2 motion-reduce:transition-none",
  {
    variants: {
      active: {
        true: "bg-active text-ink",
        false: "text-muted",
      },
    },
  },
);

export function WorkspaceProductSwitcher({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  const inAds = pathname === "/ads";

  return (
    <nav
      aria-label="Switch product"
      className="mb-2 flex shrink-0 rounded-[var(--workspace-nav-radius)] bg-panel p-0.5 ring-1 ring-line ring-inset"
    >
      <Link
        aria-current={inAds ? undefined : "true"}
        className={productLink({ active: !inAds })}
        href="/"
        onClick={onNavigate}
      >
        <span className="workspace-product-label">Creative</span>
      </Link>
      <Link
        aria-current={inAds ? "page" : undefined}
        className={productLink({ active: inAds })}
        href="/ads"
        onClick={onNavigate}
      >
        <span className="workspace-product-label">Ads</span>
      </Link>
      <a
        aria-label="Dev (opens in a new tab)"
        className={productLink({ active: false })}
        href="https://dev.runway.com/"
        rel="noopener noreferrer"
        target="_blank"
      >
        <span className="workspace-product-label">Dev</span>
      </a>
    </nav>
  );
}
