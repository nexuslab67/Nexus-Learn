import { Card } from "@/src/components/ui/Card";

export default function ContactPage() {
  return (
    <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-8 md:px-8">
      <header className="rounded-xl border border-secondary/20 bg-surface-container-low/90 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
        <span className="font-label-sm text-label-sm text-secondary">
          Support
        </span>
        <h1 className="mt-3 font-h1 text-h1 text-primary">Contact Us</h1>
        <p className="mt-3 max-w-3xl text-body-lg text-on-surface-variant">
          Contact and support channels are not wired into this pre-release
          frontend yet.
        </p>
      </header>

      <Card className="border-dashed">
        <h2 className="font-h3 text-h3 text-primary">Coming soon</h2>
        <p className="mt-2 text-body-md text-on-surface-variant">
          A support contact flow will be added after the main product routes are
          migrated.
        </p>
      </Card>
    </section>
  );
}
