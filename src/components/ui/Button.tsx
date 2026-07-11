import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  isLoading?: boolean;
  variant?: ButtonVariant;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border border-secondary/30 bg-primary-container text-on-primary shadow-sm shadow-secondary/10 hover:border-secondary hover:bg-surface-container-high disabled:border-outline-variant disabled:bg-surface-container disabled:text-text-subtle",
  secondary:
    "border border-secondary-container bg-secondary-container text-on-secondary-container shadow-sm shadow-secondary/20 hover:bg-secondary-fixed disabled:border-outline-variant disabled:bg-surface-container disabled:text-text-subtle",
  ghost:
    "border border-transparent bg-transparent text-on-surface hover:border-outline-variant hover:bg-surface-container disabled:text-text-subtle",
  danger:
    "border border-error/50 bg-error text-on-error hover:bg-error/80 disabled:border-outline-variant disabled:bg-surface-container disabled:text-text-subtle",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className = "",
      disabled,
      isLoading = false,
      type = "button",
      variant = "primary",
      ...props
    },
    ref,
  ) => (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 font-button text-button transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:cursor-not-allowed disabled:opacity-70 ${variantClasses[variant]} ${className}`}
      disabled={disabled || isLoading}
      ref={ref}
      type={type}
      {...props}
    >
      {isLoading ? (
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent"
        />
      ) : null}
      {children}
    </button>
  ),
);

Button.displayName = "Button";
