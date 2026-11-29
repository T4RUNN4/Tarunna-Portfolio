import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import portfolio from "../data/portfolio";
import SafeImage from "../components/SafeImage";
import { FadeInView, LetterRevealInView, ease } from "../components/Motion";

function PolaroidRole({ role, delay = 0 }) {
  const [index, setIndex] = useState(0);
  const tilt = role.rotate?.includes("-") ? -3 : 3;

  useEffect(() => {
    if (role.images.length < 2) return undefined;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % role.images.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [role.images.length]);

  return (
    <motion.article
      className="flex justify-center"
      initial={{ opacity: 0, y: 32, rotate: tilt * 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      whileHover={{ scale: 1.02, rotate: 0, zIndex: 2 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease }}
    >
      <div className="relative w-full max-w-md bg-white p-3 pb-4 shadow-[0_6px_18px_rgba(17,18,18,0.22)] sm:p-3.5 sm:pb-5">
        <span aria-hidden className="absolute -left-4 -top-2 z-10 h-5 w-16 -rotate-[38deg] bg-[var(--ca-cyan)]/70 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />
        <span aria-hidden className="absolute -right-4 -top-2 z-10 h-5 w-16 rotate-[38deg] bg-[var(--ca-yellow-soft)]/70 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />

        <div className="relative w-full overflow-hidden bg-[var(--ca-chrome)]">
          <SafeImage
            src={role.images[index]}
            alt={`${role.company} — ${role.title}`}
            className="ca-sharp-media block h-auto w-full"
            loading="eager"
            decoding="async"
          />

          {role.images.length > 1 && (
            <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
              {role.images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  aria-label={`Show photo ${i + 1}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setIndex(i);
                  }}
                  className={`h-2 w-2 border border-[var(--ca-ink)] ${
                    i === index ? "bg-[var(--ca-ink)]" : "bg-white/80"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="mt-3 px-1 text-center">
          <p className="ca-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--ca-gray)] sm:text-xs">
            {role.date}
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-[var(--ca-ink)] sm:text-2xl">
            {role.company}
          </h3>
          <p className="ca-mono mt-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[var(--ca-violet)]">
            {role.title}
          </p>
          <ul className="mt-4 space-y-2 text-left text-sm leading-relaxed text-[var(--ca-ink)]/80">
            {role.points.map((point) => (
              <li key={point} className="flex gap-2.5">
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--ca-ink)]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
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

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 px-4 sm:gap-14 sm:px-8 md:grid-cols-2 lg:px-12">
        {experience.roles.map((role, i) => (
          <PolaroidRole key={role.id} role={role} delay={0.08 + i * 0.1} />
        ))}
      </div>
    </section>
  );
}
