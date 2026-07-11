import { DashboardCard } from "./DashboardCard";
import { QuickActions } from "./QuickActions";

const primaryCards = [
  {
    description: "Practice exam-style questions and keep the test flow sharp.",
    href: "/cbt",
    icon: "quiz",
    label: "Pre-release",
    title: "CBT",
  },
  {
    description: "Turn weak spots into review decks before the next session.",
    href: "/flashcards",
    icon: "style",
    label: "Pre-release",
    title: "Flashcards",
  },
  {
    description: "Queue into Flash Clash, Sprint, or Battle Royale foundations.",
    href: "/arena",
    icon: "sports_esports",
    label: "Pre-release",
    title: "Arena",
  },
];

const secondaryCards = [
  {
    description: "Browse saved materials, subjects, and learning resources.",
    href: "/library",
    icon: "library_books",
    label: "Core",
    title: "Library",
  },
  {
    description: "Track study signals once the migrated data views come online.",
    href: "/analytics",
    icon: "insights",
    label: "Soon",
    title: "Analytics",
  },
];

export function DashboardHome() {
  return (
    <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-4 py-8 md:px-8">
      <header className="overflow-hidden rounded-xl border border-secondary/20 bg-surface-container-low/90 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
        <span className="font-label-sm text-label-sm text-secondary">
          Nexus Learn dashboard
        </span>
        <div className="mt-3 grid gap-6 lg:grid-cols-[1fr_360px] lg:items-end">
          <div>
            <h1 className="font-h1 text-h1 text-primary">Ready for today?</h1>
            <p className="mt-3 max-w-3xl text-body-lg text-on-surface-variant">
              Start with CBT practice, flashcard review, or the Arena foundation.
              The deeper progress dashboard will arrive after the core flows are
              migrated.
            </p>
          </div>
          <QuickActions />
        </div>
      </header>

      <div className="grid gap-4 lg:grid-cols-3">
        {primaryCards.map((card) => (
          <DashboardCard isFeatured key={card.title} {...card} />
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {secondaryCards.map((card) => (
          <DashboardCard key={card.title} {...card} />
        ))}
      </div>
    </section>
  );
}
