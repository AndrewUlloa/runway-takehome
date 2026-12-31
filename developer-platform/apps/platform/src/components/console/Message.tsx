import type { ReactNode } from "react";

/** What a page says when it has nothing to list. */
export const Message = ({
  title,
  children,
  actions,
}: {
  title: string;
  children: ReactNode;
  actions?: ReactNode;
}) => (
  <section className="empty">
    <h2>{title}</h2>
    <p>{children}</p>
    {actions && <div className="empty-actions">{actions}</div>}
  </section>
);

/** Holds a page's place until the browser has read the account. */
export const Loading = ({ label }: { label?: string }) => (
  <div className="skeleton" role="status">
    {/* Draws every line and button where this page had them last time. The first
        time, it stays empty and the shapes below show. */}
    <page-outline suppressHydrationWarning />
    <p className="visually-hidden">{label}</p>
    <div aria-hidden className="skeleton-page">
      <span data-title />
      <span data-line />
      <span data-row />
      <span data-row />
      <span data-row />
      <span data-row />
    </div>
  </div>
);
