"use client";

export interface ArenaFeedback {
  id: number;
  message: string;
  tone: "danger" | "positive" | "warning";
}

export function ArenaFeedbackOverlay({ feedback }: { feedback: ArenaFeedback | null }) {
  if (!feedback) return null;
  const tone = feedback.tone === "danger"
    ? "border-error/70 bg-error-container text-on-error-container shadow-[0_0_55px_rgba(255,90,106,.4)]"
    : feedback.tone === "positive"
      ? "border-secondary/70 bg-primary-container text-secondary-container shadow-[0_0_55px_rgba(0,227,253,.35)]"
      : "border-warning/70 bg-surface-container-high text-warning shadow-[0_0_55px_rgba(246,201,69,.35)]";
  return <div aria-live="polite" className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center px-4">
    <div className={`arena-type-critical animate-arena-feedback rounded-2xl border px-8 py-6 text-center font-h2 text-h2 ${tone}`}>{feedback.message}</div>
  </div>;
}
