export function CbtProgress({
  answered,
  total,
}: {
  answered: number;
  total: number;
}) {
  const percent = total > 0 ? Math.round((answered / total) * 100) : 0;

  return (
    <div className="sticky top-0 z-20 rounded-lg border border-outline-variant/70 bg-surface-primary/95 p-4 shadow-[0_10px_28px_rgba(0,0,0,0.22)] backdrop-blur-md">
      <div className="flex items-center justify-between gap-4">
        <span className="font-semibold text-primary">Progress</span>
        <span className="text-sm font-bold text-secondary">
          {answered}/{total}
        </span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-container-high">
        <div
          className="h-full rounded-full bg-secondary shadow-[0_0_16px_rgba(0,227,253,0.35)]"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
