"use client";

import { useEffect, useState } from "react";

const COUNTDOWN_STEPS = ["3", "2", "1", "GO!"] as const;
const STEP_DURATION_MS = 750;

export function ArenaStartCountdown() {
  const [stepIndex, setStepIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timers = COUNTDOWN_STEPS.map((_, index) =>
      window.setTimeout(() => setStepIndex(index), index * STEP_DURATION_MS),
    );
    timers.push(
      window.setTimeout(
        () => setIsVisible(false),
        COUNTDOWN_STEPS.length * STEP_DURATION_MS,
      ),
    );

    return () => timers.forEach(window.clearTimeout);
  }, []);

  if (!isVisible) {
    return null;
  }

  const step = COUNTDOWN_STEPS[stepIndex];

  return (
    <div
      aria-atomic="true"
      aria-live="polite"
      className="fixed inset-0 z-50 grid place-items-center bg-primary-container/90 backdrop-blur-sm"
      role="status"
    >
      <span
        className={`arena-countdown-step font-h1 text-[clamp(6rem,24vw,13rem)] font-black leading-none ${
          step === "GO!" ? "text-tertiary" : "text-secondary"
        }`}
        key={step}
      >
        {step}
      </span>
      <style jsx>{`
        .arena-countdown-step {
          animation: arena-countdown-pulse ${STEP_DURATION_MS}ms ease-out both;
          filter: drop-shadow(0 0 2rem currentColor);
        }

        @keyframes arena-countdown-pulse {
          0% { opacity: 0; transform: scale(0.65); }
          25% { opacity: 1; transform: scale(1); }
          75% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.25); }
        }

        @media (prefers-reduced-motion: reduce) {
          .arena-countdown-step {
            animation-name: arena-countdown-fade;
            filter: none;
          }

          @keyframes arena-countdown-fade {
            0%, 100% { opacity: 0; }
            20%, 80% { opacity: 1; }
          }
        }
      `}</style>
    </div>
  );
}
