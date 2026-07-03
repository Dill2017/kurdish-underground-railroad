import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import MapView from "./components/MapView";
import TimelineSlider from "./components/TimelineSlider";
import LocationCard from "./components/LocationCard";
import { routeData } from "./data/routeData";

export default function App() {
  const [activeStep, setActiveStep] = useState(0);
  const [started, setStarted] = useState(false);

  const step = routeData[activeStep];

  return (
    <div className="relative h-full w-full overflow-hidden bg-ink-900">
      {/* Map fills the entire viewport */}
      <MapView activeStep={activeStep} onSelect={setActiveStep} />

      {/* Vignette for cinematic depth (does not block interaction) */}
      <div className="pointer-events-none absolute inset-0 z-[400] [background:radial-gradient(ellipse_at_center,transparent_55%,rgba(5,8,12,0.55)_100%)]" />

      {/* Header / title bar */}
      <header className="pointer-events-none absolute left-0 right-0 top-0 z-[600] flex items-start justify-between px-4 pb-2 pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-8 sm:py-5">
        <div>
          <h1 className="font-serif text-lg leading-tight text-slate-50 sm:text-xl">
            The Kurdish Underground Railroad
          </h1>
          <p className="mt-0.5 font-sans text-[11px] uppercase tracking-[0.3em] text-amber-route/80">
            An escape from Anfal &middot; 1988&ndash;1990
          </p>
        </div>
      </header>

      {/* Location card overlay */}
      {started && (
        <div className="absolute left-0 right-0 top-[4.5rem] z-[600] flex w-full justify-center px-3 sm:top-24 sm:justify-start sm:px-8">
          <LocationCard
            step={step}
            index={activeStep}
            total={routeData.length}
          />
        </div>
      )}

      {/* Timeline docked at the bottom */}
      {started && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="pointer-events-none absolute bottom-0 left-0 right-0 z-[600] px-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-8"
        >
          <TimelineSlider activeStep={activeStep} onSelect={setActiveStep} />
        </motion.div>
      )}

      {/* Intro splash */}
      <AnimatePresence>
        {!started && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 z-[800] flex items-center justify-center bg-ink-900/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mx-4 max-w-xl rounded-3xl border border-white/10 bg-ink-800/70 p-8 text-center shadow-card backdrop-blur-2xl sm:p-12"
            >
              <p className="font-sans text-[11px] uppercase tracking-[0.4em] text-amber-route/80">
                Interactive Map &amp; Timeline
              </p>
              <h1 className="mt-4 font-serif text-3xl leading-tight text-slate-50 sm:text-5xl">
                The Kurdish
                <br />
                Underground Railroad
              </h1>
              <p className="mx-auto mt-5 max-w-md font-sans text-[15px] leading-relaxed text-slateblue-300">
                Trace the clandestine escape route of an Iraqi Kurdish family
                fleeing the Anfal campaign &mdash; on foot across mined
                mountains into Iran, through Tehran&rsquo;s smuggling
                underground and a Syrian safe house, to asylum in London.
              </p>
              <button
                type="button"
                onClick={() => setStarted(true)}
                className="mt-8 rounded-full border border-amber-route/50 bg-amber-route/10 px-8 py-3 font-sans text-sm font-medium uppercase tracking-[0.2em] text-amber-glow transition hover:bg-amber-route/20 hover:shadow-glow"
              >
                Begin the journey
              </button>
              <p className="mt-6 font-sans text-[11px] leading-relaxed text-slate-600">
                A respectful, educational reconstruction based on historical
                records. Use the timeline, arrow keys, or map markers to
                navigate.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
