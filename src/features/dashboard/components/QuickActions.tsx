import Link from "next/link";

const quickActions = [
  { href: "/cbt", icon: "quiz", label: "Start CBT" },
  { href: "/flashcards", icon: "style", label: "Review Flashcards" },
  { href: "/arena", icon: "sports_esports", label: "Enter Arena" },
];

export function QuickActions() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {quickActions.map((action) => (
        <Link
          className="flex items-center justify-center gap-2 rounded-lg border border-outline-variant/70 bg-surface-primary/90 px-4 py-3 font-semibold text-primary transition-colors hover:border-secondary hover:bg-surface-container-high hover:text-secondary"
          href={action.href}
          key={action.href}
        >
          <span aria-hidden="true" className="material-symbols-outlined">
            {action.icon}
          </span>
          {action.label}
        </Link>
      ))}
    </div>
  );
}
