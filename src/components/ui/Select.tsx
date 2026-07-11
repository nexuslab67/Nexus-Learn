import { forwardRef, type SelectHTMLAttributes } from "react";

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: string;
  label?: string;
  options: SelectOption[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    { className = "", error, id, label, options, placeholder, ...props },
    ref,
  ) => {
    const selectId = id ?? props.name;

    return (
      <label className="block space-y-2">
        {label ? (
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            {label}
          </span>
        ) : null}
        <select
          aria-invalid={Boolean(error)}
          className={`min-h-11 w-full rounded-lg border border-outline-variant bg-surface-container-low px-3 py-2 text-body-md text-on-surface transition-colors focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/25 disabled:cursor-not-allowed disabled:bg-surface-container disabled:text-text-subtle ${className}`}
          id={selectId}
          ref={ref}
          {...props}
        >
          {placeholder ? <option value="">{placeholder}</option> : null}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error ? <span className="text-sm text-error">{error}</span> : null}
      </label>
    );
  },
);

Select.displayName = "Select";
