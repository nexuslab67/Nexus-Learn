import type { ReactNode } from "react";

export interface EmptyStateProps {
  action?: ReactNode;
  className?: string;
  message?: string;
  title?: string;
}

export function EmptyState({
  action,
  className = "",
  message = "There is nothing here yet.",
  title = "No results",
}: EmptyStateProps) {
  return (
    <div
      className={`rounded-lg border border-dashed border-outline-variant bg-surface-container-low p-6 text-center text-on-surface ${className}`}
    >
      <h2 className="font-h3 text-h3 text-on-surface">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-body-md text-on-surface-variant">
        {message}
      </p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
