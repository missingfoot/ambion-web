import type { ReactNode } from "react";

// Shared empty state: icon in a soft disc, a heading, a line of help and actions.
export default function EmptyState({ icon, title, children, actions }: { icon: ReactNode; title: string; children?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mk-empty-state" role="status">
      <span className="mk-empty-state__icon" aria-hidden="true">
        {icon}
      </span>
      <h3 className="mk-empty-state__title">{title}</h3>
      {children && <p className="mk-empty-state__text">{children}</p>}
      {actions && <div className="mk-empty-state__actions">{actions}</div>}
    </div>
  );
}
