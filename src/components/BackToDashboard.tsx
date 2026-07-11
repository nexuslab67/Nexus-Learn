import Link from "next/link";

export function BackToDashboard({ className = "" }: { className?: string }) {
  return <Link aria-label="Back to Dashboard" className={`inline-flex w-fit items-center gap-2 rounded-lg border border-outline-variant/70 bg-surface-container-low px-3 py-2 text-sm font-semibold text-primary transition-colors hover:border-secondary/60 hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary ${className}`} href="/">
    <span aria-hidden="true" className="material-symbols-outlined text-base">arrow_back</span><span>Dashboard</span>
  </Link>;
}
