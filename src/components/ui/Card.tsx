import type { HTMLAttributes, ReactNode } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Card({ children, className = "", ...props }: CardProps) {
  return (
    <div
      className={`rounded-lg border border-outline-variant/80 bg-surface-primary p-4 shadow-[0_18px_45px_rgba(0,0,0,0.22)] ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
