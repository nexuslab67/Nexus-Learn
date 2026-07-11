import Link from "next/link";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";

const assessmentPaths = [
  {
    href: "/cbt",
    icon: "laptop_mac",
    label: "Available",
    title: "Computer Based Test",
    description:
      "Start the migrated CBT flow with authenticated attempts and result review.",
  },
  {
    href: "/arena",
    icon: "sports_esports",
    label: "Pre-release",
    title: "Arena practice",
    description:
      "Use the migrated Arena setup for supported competitive practice modes.",
  },
];

export default function AssessmentPage() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <header className="rounded-xl border border-secondary/20 bg-surface-container-low/90 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
        <span className="font-label-sm text-label-sm text-secondary">
          Assessment
        </span>
        <h1 className="mt-3 font-h1 text-h1 text-primary">
          Choose an assessment path
        </h1>
        <p className="mt-3 max-w-3xl text-body-lg text-on-surface-variant">
          The full assessment hub from the legacy app is not migrated yet. For
          pre-release, this page routes to the assessment flows that are
          actually available in the App Router.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {assessmentPaths.map((path) => (
          <Card className="flex h-full flex-col transition-colors hover:border-secondary/50" key={path.href}>
            <div className="flex items-start justify-between gap-4">
              <span
                aria-hidden="true"
                className="material-symbols-outlined rounded-lg border border-secondary/20 bg-surface-container-low p-2 text-secondary"
              >
                {path.icon}
              </span>
              <span className="rounded-full border border-secondary/20 bg-surface-container-low px-3 py-1 text-xs font-bold text-secondary">
                {path.label}
              </span>
            </div>
            <h2 className="mt-5 font-h3 text-h3 text-primary">{path.title}</h2>
            <p className="mt-2 flex-1 text-body-md text-on-surface-variant">
              {path.description}
            </p>
            <Link className="mt-5 inline-flex" href={path.href}>
              <Button>{path.title === "Computer Based Test" ? "Open CBT" : "Open Arena"}</Button>
            </Link>
          </Card>
        ))}
      </div>

      <Card className="border-dashed">
        <h2 className="font-h3 text-h3 text-primary">
          Advanced assessment hub coming later
        </h2>
        <p className="mt-2 text-body-md text-on-surface-variant">
          Formal assessment browsing, quiz recommendations, and richer PvP
          assessment selection remain disabled until their contracts are
          migrated intentionally.
        </p>
      </Card>
    </section>
  );
}
