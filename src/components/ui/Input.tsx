import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
  endAdornment?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", endAdornment, error, id, label, ...props }, ref) => {
    const inputId = id ?? props.name;

    return (
      <label className="block space-y-2">
        {label ? (
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            {label}
          </span>
        ) : null}
        <span className="relative block">
          <input
            aria-invalid={Boolean(error)}
            className={`min-h-11 w-full rounded-lg border border-outline-variant bg-surface-container-low px-3 py-2 text-body-md text-on-surface transition-colors placeholder:text-text-subtle focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/25 disabled:cursor-not-allowed disabled:bg-surface-container disabled:text-text-subtle ${endAdornment ? "pr-11" : ""} ${className}`}
            id={inputId}
            ref={ref}
            {...props}
          />
          {endAdornment ? (
            <span className="absolute inset-y-0 right-2 flex items-center">
              {endAdornment}
            </span>
          ) : null}
        </span>
        {error ? <span className="text-sm text-error">{error}</span> : null}
      </label>
    );
  },
);

Input.displayName = "Input";
