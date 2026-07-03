import { useEffect } from "react";
import { motion } from "framer-motion";
import {
  routeData,
  TIMELINE_START_YEAR,
  TIMELINE_END_YEAR,
} from "../data/routeData";

interface TimelineSliderProps {
  activeStep: number;
  onSelect: (index: number) => void;
}

const YEARS = Array.from(
  { length: TIMELINE_END_YEAR - TIMELINE_START_YEAR + 1 },
  (_, i) => TIMELINE_START_YEAR + i
);

export default function TimelineSlider({
  activeStep,
  onSelect,
}: TimelineSliderProps) {
  const total = routeData.length;
  const stepFraction = (i: number) => (total === 1 ? 0 : i / (total - 1));
  const progress = stepFraction(activeStep) * 100;

  // Keyboard navigation across the whole app.
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target?.tagName === "INPUT" || target?.tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        onSelect(Math.min(total - 1, activeStep + 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        onSelect(Math.max(0, activeStep - 1));
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [activeStep, onSelect, total]);

  const active = routeData[activeStep];

  return (
    <div className="pointer-events-auto w-full">
      <div className="mx-auto flex max-w-5xl items-center gap-4 rounded-2xl border border-white/10 bg-ink-800/70 px-4 py-4 shadow-card backdrop-blur-xl sm:px-6">
        {/* Prev */}
        <button
          type="button"
          aria-label="Previous step"
          disabled={activeStep === 0}
          onClick={() => onSelect(Math.max(0, activeStep - 1))}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 bg-ink-600/80 text-lg text-slate-200 transition hover:border-amber-route/60 hover:text-amber-route disabled:cursor-not-allowed disabled:opacity-30"
        >
          &#8592;
        </button>

        {/* Track */}
        <div className="relative flex-1 select-none pt-6 pb-7">
          {/* Year axis */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-between px-1">
            {YEARS.map((y) => (
              <span
                key={y}
                className={`font-sans text-[10px] uppercase tracking-widest transition-colors ${
                  y === active.year ? "text-amber-route" : "text-slate-500"
                }`}
              >
                {y}
              </span>
            ))}
          </div>

          {/* Base line */}
          <div className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-white/10" />
          {/* Progress fill */}
          <motion.div
            className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-amber-route"
            style={{ boxShadow: "0 0 10px rgba(245,185,66,0.7)" }}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          />

          {/* Step notches */}
          {routeData.map((step, i) => {
            const isActive = i === activeStep;
            const isVisited = i < activeStep;
            return (
              <button
                key={step.id}
                type="button"
                title={`${i + 1}. ${step.name}`}
                aria-label={`Step ${i + 1}: ${step.name}`}
                onClick={() => onSelect(i)}
                className="group absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${stepFraction(i) * 100}%` }}
              >
                <span
                  className={`block rounded-full border-2 transition-all duration-300 ${
                    isActive
                      ? "h-4 w-4 border-amber-glow bg-amber-route shadow-glow"
                      : isVisited
                      ? "h-3 w-3 border-amber-route/70 bg-amber-route/80"
                      : "h-3 w-3 border-slate-500/60 bg-ink-600 group-hover:border-amber-route/70"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Next */}
        <button
          type="button"
          aria-label="Next step"
          disabled={activeStep === total - 1}
          onClick={() => onSelect(Math.min(total - 1, activeStep + 1))}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 bg-ink-600/80 text-lg text-slate-200 transition hover:border-amber-route/60 hover:text-amber-route disabled:cursor-not-allowed disabled:opacity-30"
        >
          &#8594;
        </button>
      </div>

      {/* Step counter */}
      <div className="mt-3 text-center font-sans text-[11px] uppercase tracking-[0.3em] text-slate-500">
        Step {activeStep + 1} of {total} &middot; {active.dateLabel}
      </div>
    </div>
  );
}
