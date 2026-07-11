type PlaceholderPageProps = {
  title: string;
  legacyRoute: string;
  description?: string;
  params?: Record<string, string | undefined>;
};

export function PlaceholderPage({
  title,
  legacyRoute,
  description = "This route is registered in the Next.js App Router scaffold. The existing Vite implementation has not been migrated yet.",
  params,
}: PlaceholderPageProps) {
  const paramEntries = Object.entries(params ?? {}).filter(([, value]) => value);

  return (
    <section className="flex min-h-[70vh] items-center justify-center px-lg py-xl">
      <div className="w-full max-w-3xl rounded-lg border border-secondary/20 bg-surface-container-lowest/85 p-xl shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
        <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary">
          Next.js migration placeholder
        </span>
        <h1 className="mt-sm font-h1 text-h1 text-primary">{title}</h1>
        <p className="mt-md font-body-lg text-body-lg text-on-surface-variant">
          {description}
        </p>
        <div className="mt-lg rounded-lg border border-outline-variant/50 bg-surface-container-low p-md">
          <p className="font-label-sm text-label-sm text-on-surface-variant">
            Legacy route
          </p>
          <code className="mt-xs block text-sm font-bold text-primary">
            {legacyRoute}
          </code>
        </div>
        {paramEntries.length > 0 ? (
          <div className="mt-md rounded-lg border border-outline-variant/50 bg-surface-container-low p-md">
            <p className="font-label-sm text-label-sm text-on-surface-variant">
              Route params
            </p>
            <dl className="mt-xs grid gap-xs text-sm text-primary">
              {paramEntries.map(([key, value]) => (
                <div className="flex justify-between gap-md" key={key}>
                  <dt className="font-semibold">{key}</dt>
                  <dd className="font-mono">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </div>
    </section>
  );
}
