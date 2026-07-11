import { Card } from "@/src/components/ui/Card";

export default function ForumPage() {
  return (
    <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <header className="rounded-xl border border-secondary/20 bg-surface-container-low/90 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
        <span className="font-label-sm text-label-sm text-secondary">
          Community coming soon
        </span>
        <h1 className="mt-3 font-h1 text-h1 text-primary">
          Forum is paused for pre-release
        </h1>
        <p className="mt-3 max-w-3xl text-body-lg text-on-surface-variant">
          Forum and real-time chat are staying offline until their frontend API
          and socket contracts are confirmed for the migrated App Router app.
        </p>
      </header>

      <Card className="border-dashed">
        <h2 className="font-h3 text-h3 text-primary">
          No community actions are available yet
        </h2>
        <p className="mt-2 text-body-md text-on-surface-variant">
          This page is intentionally read-only for pre-release. Discussions,
          study groups, direct messages, and live chat will return only after
          the backend routes and real-time behavior are verified.
        </p>
      </Card>
    </section>
  );
}
