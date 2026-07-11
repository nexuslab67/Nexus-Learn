import { Button } from "./Button";

export interface ErrorStateProps {
  className?: string;
  message?: string;
  onRetry?: () => void;
  title?: string;
}

export function ErrorState({
  className = "",
  message = "Something went wrong.",
  onRetry,
  title = "Unable to load",
}: ErrorStateProps) {
  return (
    <div
      className={`rounded-lg border border-error/40 bg-error-container/70 p-4 text-on-surface ${className}`}
      role="alert"
    >
      <h2 className="font-h3 text-h3 text-error">{title}</h2>
      <p className="mt-2 text-body-md text-on-surface-variant">{message}</p>
      {onRetry ? (
        <Button className="mt-4" onClick={onRetry} variant="secondary">
          Try again
        </Button>
      ) : null}
    </div>
  );
}
