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
export const Loading = ({ label }: { label: string }) => (
  <div className="skeleton" role="status">
    <p>{label}</p>
    <span />
    <span />
    <span data-tall />
  </div>
);
