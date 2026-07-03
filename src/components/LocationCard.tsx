import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { RouteStep } from "../data/routeData";

interface LocationCardProps {
  step: RouteStep;
  index: number;
  total: number;
}

export default function LocationCard({ step, index, total }: LocationCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const showImage = step.image && !imgFailed;

  return (
    <AnimatePresence mode="wait">
      <motion.article
        key={step.id}
        initial={{ opacity: 0, x: -40, filter: "blur(6px)" }}
        animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, x: 40, filter: "blur(6px)" }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="card-scroll pointer-events-auto flex max-h-[min(58vh,calc(100vh-11.5rem))] w-[min(96vw,26rem)] flex-col overflow-y-auto rounded-2xl border border-white/10 bg-ink-800/75 shadow-card backdrop-blur-2xl sm:max-h-[calc(100vh-13rem)]"
      >
        {/* Header */}
        <header className="border-b border-white/10 px-6 pb-4 pt-5">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-amber-route font-sans text-sm font-semibold text-ink-900">
              {index + 1}
            </span>
            <span className="font-sans text-[11px] uppercase tracking-[0.28em] text-amber-route/90">
              Stop {index + 1} / {total}
            </span>
          </div>
          <h2 className="mt-3 font-serif text-2xl leading-tight text-slate-50">
            {step.name}
          </h2>
          <p className="mt-1 font-sans text-sm text-slateblue-300">
            {step.region}
          </p>
          <p className="mt-3 inline-flex rounded-md bg-ink-600/70 px-2.5 py-1 font-sans text-[11px] font-medium uppercase tracking-wider text-amber-glow/90">
            {step.dateLabel}
          </p>
        </header>

        {/* Media */}
        <div className="px-6 pt-5">
          <figure className="relative aspect-[16/9] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-ink-700 to-ink-900">
            {showImage ? (
              <>
                {!imgLoaded && (
                  <div className="absolute inset-0 animate-pulse bg-ink-700/60" />
                )}
                <img
                  src={step.image!.src}
                  alt={step.image!.alt}
                  loading="lazy"
                  onLoad={() => setImgLoaded(true)}
                  onError={() => setImgFailed(true)}
                  className={`h-full w-full object-cover transition-opacity duration-700 ${
                    imgLoaded ? "opacity-100" : "opacity-0"
                  }`}
                />
                {/* Gradient scrim for caption legibility */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink-900/90 via-ink-900/20 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 px-3 pb-2">
                  <span className="font-sans text-[11px] leading-snug text-slate-200 drop-shadow">
                    {step.mediaCaption}
                  </span>
                  <a
                    href={step.image!.creditUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 font-sans text-[9px] uppercase tracking-wider text-slate-400 underline decoration-slate-500/40 underline-offset-2 transition hover:text-amber-route"
                    title={step.image!.credit}
                  >
                    {step.image!.credit.split(" / ")[0]}
                  </a>
                </figcaption>
              </>
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <div className="pointer-events-none absolute inset-0 opacity-40 [background:radial-gradient(circle_at_30%_20%,rgba(245,185,66,0.15),transparent_60%)]" />
                <div className="px-6 text-center">
                  <div className="mx-auto mb-2 grid h-10 w-10 place-items-center rounded-full border border-white/15 text-slateblue-300">
                    &#9635;
                  </div>
                  <p className="font-sans text-[11px] leading-relaxed text-slate-500">
                    {step.mediaCaption}
                  </p>
                </div>
              </div>
            )}
          </figure>
        </div>

        {/* Narrative */}
        <div className="px-6 py-5">
          <p className="mb-2 font-sans text-[10px] uppercase tracking-[0.28em] text-slateblue-400">
            Geographic Context
          </p>
          <p className="mb-4 font-sans text-[13px] italic leading-relaxed text-slateblue-300">
            {step.coordinatesContext}
          </p>

          <p className="mb-2 font-sans text-[10px] uppercase tracking-[0.28em] text-slateblue-400">
            Historical Narrative
          </p>
          <p className="font-sans text-[15px] leading-relaxed text-slate-200">
            {step.narrative}
          </p>

          <div className="mt-4 rounded-lg border-l-2 border-amber-route/70 bg-ink-700/50 px-4 py-3">
            <p className="font-sans text-[14px] leading-relaxed text-slate-300">
              {step.notes}
            </p>
          </div>
        </div>

        {/* Citations footer */}
        <footer className="mt-auto border-t border-white/10 bg-ink-900/50 px-6 py-4">
          <p className="mb-3 font-sans text-[10px] uppercase tracking-[0.28em] text-slateblue-400">
            Sources &amp; Citations
          </p>
          <ul className="space-y-2.5">
            {step.citations.map((c) => (
              <li key={c.url} className="flex gap-2">
                <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-route/80" />
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[12.5px] leading-snug text-slateblue-300 underline decoration-slateblue-400/40 underline-offset-2 transition hover:text-amber-route hover:decoration-amber-route/60"
                >
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </motion.article>
    </AnimatePresence>
  );
}
