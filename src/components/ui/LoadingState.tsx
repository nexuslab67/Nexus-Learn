export interface LoadingStateProps {
  className?: string;
  message?: string;
}

export function LoadingState({
  className = "",
  message = "Loading...",
}: LoadingStateProps) {
  return (
    <div
      className={`flex min-h-32 items-center justify-center gap-3 text-on-surface-variant ${className}`}
      role="status"
    >
      <span
        aria-hidden="true"
        className="h-5 w-5 animate-spin rounded-full border-2 border-secondary border-r-transparent"
      />
      <span>{message}</span>
    </div>
  );
}
