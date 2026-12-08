import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import portfolio, { imageSize } from "../data/portfolio";
import SafeImage from "../components/SafeImage";
import { FadeInView, LetterRevealInView, ease } from "../components/Motion";

const SLIDE_MS = 3200;

function SlideNav({ onPrev, onNext, className = "" }) {
  return (
    <div className={`pointer-events-none absolute inset-y-0 left-0 right-0 z-20 flex items-center justify-between px-1.5 ${className}`}>
      <button
        type="button"
        aria-label="Previous image"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="pointer-events-auto flex h-8 w-8 items-center justify-center border-2 border-[var(--ca-ink)] bg-white/90 text-[var(--ca-ink)] shadow-[2px_2px_0_rgba(25,21,16,0.2)] transition-transform hover:scale-105"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4" aria-hidden>
          <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Next image"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="pointer-events-auto flex h-8 w-8 items-center justify-center border-2 border-[var(--ca-ink)] bg-white/90 text-[var(--ca-ink)] shadow-[2px_2px_0_rgba(25,21,16,0.2)] transition-transform hover:scale-105"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4" aria-hidden>
          <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}

function ProgressBar({ slideKey, paused, duration, onComplete }) {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-20 h-1 bg-[var(--ca-yellow)]/20">
      <div
        key={slideKey}
        className="ca-slide-progress h-full bg-[var(--ca-yellow)]"
        style={{
          animationDuration: `${duration}ms`,
          animationPlayState: paused ? "paused" : "running",
        }}
        onAnimationEnd={onComplete}
      />
    </div>
  );
}

function PolaroidRole({ role, delay = 0 }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [hovered, setHovered] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const tilt = role.rotate?.includes("-") ? -3 : 3;
  const multi = role.images.length > 1;
  const paused = !multi || hovered || zoomed;
  const alt = `${role.company} — ${role.title}`;

  const goTo = (next, dir) => {
    setDirection(dir);
    setIndex(next);
  };

  const goPrev = () => {
    goTo((index - 1 + role.images.length) % role.images.length, -1);
  };

  const goNext = () => {
    goTo((index + 1) % role.images.length, 1);
  };

  useEffect(() => {
    if (!zoomed) return undefined;
    const total = role.images.length;
    const onKey = (e) => {
      if (e.key === "Escape") setZoomed(false);
      if (total < 2) return;
      if (e.key === "ArrowLeft") {
        setDirection(-1);
        setIndex((i) => (i - 1 + total) % total);
      }
      if (e.key === "ArrowRight") {
        setDirection(1);
        setIndex((i) => (i + 1) % total);
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [zoomed, role.images.length]);

  const slide = (
    <AnimatePresence mode="wait" custom={direction}>
      <motion.div
        key={role.images[index]}
        custom={direction}
        initial={{ opacity: 0, x: direction * 48 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: direction * -48 }}
        transition={{ duration: 0.35, ease }}
        className="w-full"
      >
        <SafeImage
          src={role.images[index]}
          alt={alt}
          width={imageSize[role.images[index]][0]}
          height={imageSize[role.images[index]][1]}
          zoomable={false}
          className="ca-sharp-media block h-auto w-full"
          loading="eager"
          decoding="async"
        />
      </motion.div>
    </AnimatePresence>
  );

  return (
    <>
      <motion.article
        className="flex justify-center px-1 sm:px-0"
        initial={{ opacity: 0, y: 32, rotate: tilt * 2 }}
        whileInView={{ opacity: 1, y: 0, rotate: tilt }}
        whileHover={{ scale: 1.02, rotate: 0, zIndex: 2 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, delay, ease }}
      >
        <div className="relative w-full bg-white p-3.5 pb-5 shadow-[0_6px_18px_rgba(17,18,18,0.22)] sm:p-4 sm:pb-6">
          <span aria-hidden className="absolute -left-4 -top-2 z-10 h-5 w-16 -rotate-[38deg] bg-[var(--ca-cyan)]/70 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />
          <span aria-hidden className="absolute -right-4 -top-2 z-10 h-5 w-16 rotate-[38deg] bg-[var(--ca-yellow-soft)]/70 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />

          <div
            className="relative w-full overflow-hidden bg-[var(--ca-chrome)]"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <button
              type="button"
              aria-label={`Zoom ${alt}`}
              className="block w-full cursor-zoom-in text-left"
              onClick={() => setZoomed(true)}
            >
              {slide}
            </button>

            {multi && (
              <>
                <SlideNav onPrev={goPrev} onNext={goNext} />
                <ProgressBar
                  slideKey={`${role.id}-${index}`}
                  paused={paused}
                  duration={SLIDE_MS}
                  onComplete={goNext}
                />
                <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 gap-1.5">
                  {role.images.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      aria-label={`Show photo ${i + 1}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        goTo(i, i > index ? 1 : -1);
                      }}
                      className={`h-2 w-2 border border-[var(--ca-ink)] ${
                        i === index ? "bg-[var(--ca-ink)]" : "bg-white/80"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="mt-4 px-1 text-center sm:px-2">
            <p className="ca-mono text-xs font-bold uppercase tracking-[0.18em] text-[var(--ca-gray)] sm:text-sm">
              {role.date}
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--ca-ink)] sm:text-3xl">
              {role.company}
            </h3>
            <p className="ca-mono mt-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[var(--ca-violet)] sm:text-sm">
              {role.title}
            </p>
            <ul className="mt-5 space-y-2.5 text-left text-base leading-relaxed text-[var(--ca-ink)]/80">
              {role.points.map((point) => (
                <li key={point} className="flex gap-2.5">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[var(--ca-ink)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.article>

      {zoomed &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--ca-ink)]/80 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            onClick={() => setZoomed(false)}
          >
            <button
              type="button"
              aria-label="Close"
              className="ca-mono absolute right-4 top-4 z-30 border-2 border-white bg-[var(--ca-ink)] px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-white"
              onClick={() => setZoomed(false)}
            >
              Close
            </button>

            <div
              className="relative max-h-[90vh] w-full max-w-[min(96vw,1100px)] overflow-hidden bg-[var(--ca-ink)]"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.img
                  key={role.images[index]}
                  src={role.images[index]}
                  alt={alt}
                  width={imageSize[role.images[index]][0]}
                  height={imageSize[role.images[index]][1]}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 56 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -56 }}
                  transition={{ duration: 0.35, ease }}
                  className="max-h-[90vh] w-full object-contain"
                />
              </AnimatePresence>

              {multi && (
                <>
                  <SlideNav onPrev={goPrev} onNext={goNext} className="px-3" />
                  <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-1.5">
                    {role.images.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        aria-label={`Show photo ${i + 1}`}
                        onClick={() => goTo(i, i > index ? 1 : -1)}
                        className={`h-2.5 w-2.5 border border-white ${
                          i === index ? "bg-white" : "bg-white/30"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}

export default function Experience() {
  const { experience } = portfolio;

  return (
    <section id="experience" className="ca-grid scroll-mt-24 pb-20 pt-10 sm:pb-28 sm:pt-16">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 pb-12 text-center sm:pb-16">
        <FadeInView y={16}>
          <p className="ca-hand text-2xl text-[var(--ca-ink)] sm:text-3xl">{experience.label}</p>
        </FadeInView>
        <h2 className="mt-4">
          <LetterRevealInView
            text={experience.title}
            className="ca-display text-6xl uppercase leading-[0.9] tracking-tight text-[var(--ca-ink)] sm:text-8xl"
          />
        </h2>
        <FadeInView delay={0.15} y={18}>
          <p className="ca-hand mt-5 max-w-xl text-2xl leading-snug text-[var(--ca-ink)]/75 sm:text-3xl">
            {experience.blurb}
          </p>
        </FadeInView>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 sm:gap-14 sm:px-8 md:grid-cols-2 lg:gap-16 lg:px-12">
        {experience.roles.map((role, i) => (
          <PolaroidRole key={role.id} role={role} delay={0.08 + i * 0.1} />
        ))}
      </div>
    </section>
  );
}
