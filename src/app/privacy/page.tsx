import { Card } from "@/src/components/ui/Card";

export default function PrivacyPage() {
  return (
    <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <header className="rounded-xl border border-secondary/20 bg-surface-container-low/90 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
        <span className="font-label-sm text-label-sm text-secondary">
          Legal
        </span>
        <h1 className="mt-3 font-h1 text-h1 text-primary">Privacy Policy</h1>
        <p className="mt-3 max-w-3xl text-body-lg text-on-surface-variant">
          The pre-release privacy page is not finalized yet.
        </p>
      </header>

      <Card className="border-dashed">
        <h2 className="font-h3 text-h3 text-primary">Temporarily unavailable</h2>
        <p className="mt-2 text-body-md text-on-surface-variant">
          A complete privacy policy should be added before public release. This
          route exists to keep footer navigation inside the App Router.
        </p>
      </Card>
    </section>
  );
}
