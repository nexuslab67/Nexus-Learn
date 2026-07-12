import Link from "next/link";
import type { ReactNode } from "react";
import { Card } from "@/src/components/ui/Card";

export interface DashboardCardProps {
  description: string;
  href: string;
  icon: string;
  isFeatured?: boolean;
  label: string;
  title: string;
}

export function DashboardCard({
  description,
  href,
  icon,
  isFeatured = false,
  label,
  title,
}: DashboardCardProps) {
  return (
    <Link className="group block h-full" href={href}>
      <Card
        className={`flex h-full flex-col justify-between transition-all group-hover:-translate-y-1 ${
          isFeatured
            ? "border-secondary/40 bg-primary-container text-white shadow-[0_0_35px_rgba(0,227,253,0.12)]"
            : "bg-surface-primary hover:border-secondary/50"
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-4">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-lg ${
                isFeatured
                  ? "bg-secondary-container text-on-secondary-container shadow-[0_0_18px_rgba(0,227,253,0.22)]"
                  : "bg-surface-container text-secondary"
              }`}
            >
              <span
                aria-hidden="true"
                className="material-symbols-outlined"
                style={{ fontVariationSettings: '"FILL" 1' }}
              >
                {icon}
              </span>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                isFeatured
                  ? "border border-secondary/25 bg-secondary/10 text-secondary-container"
                  : "border border-outline-variant/50 bg-surface-container-low text-secondary"
              }`}
            >
              {label}
            </span>
          </div>
          <h2
            className={`mt-6 font-h3 text-h3 ${
              isFeatured ? "text-white" : "text-primary"
            }`}
          >
            {title}
          </h2>
          <p
            className={`mt-2 text-body-md ${
              isFeatured ? "text-on-primary-container" : "text-on-surface-variant"
            }`}
          >
            {description}
          </p>
        </div>
        <div
          className={`mt-6 inline-flex items-center gap-2 font-semibold ${
            isFeatured ? "text-secondary-container" : "text-secondary"
          }`}
        >
          Open
          <span aria-hidden="true" className="material-symbols-outlined text-base">
            arrow_forward
          </span>
        </div>
      </Card>
    </Link>
  );
}

export function DashboardPanel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Card className={`border-outline-variant/70 bg-surface-container-lowest/80 ${className}`}>
      {children}
    </Card>
  );
}
