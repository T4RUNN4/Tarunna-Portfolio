import { motion } from "framer-motion";
import portfolio, { imageSize } from "../data/portfolio";
import SafeImage from "../components/SafeImage";
import { FadeInView, LetterRevealInView, ease } from "../components/Motion";

function Polaroid({ photo, delay = 0 }) {
  return (
    <motion.figure
      className={`relative flex w-full max-w-sm flex-col bg-white p-2 pb-1 shadow-[0_6px_18px_rgba(17,18,18,0.22)] lg:h-full lg:max-w-none ${photo.rotate}`}
      initial={{ opacity: 0, y: 32, rotate: photo.rotate.includes("-") ? -8 : 8 }}
      whileInView={{ opacity: 1, y: 0, rotate: photo.rotate.includes("-") ? -3 : 3 }}
      whileHover={{ scale: 1.04, rotate: 0, zIndex: 2 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay, ease }}
    >
      <span aria-hidden className="absolute -left-4 -top-2 z-10 h-5 w-16 -rotate-[38deg] bg-[var(--ca-cyan)]/70 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />
      <span aria-hidden className="absolute -right-4 -top-2 z-10 h-5 w-16 rotate-[38deg] bg-[var(--ca-yellow-soft)]/70 shadow-[0_1px_3px_rgba(17,18,18,0.15)]" />
      <div className="relative aspect-[4/5] w-full overflow-hidden lg:aspect-auto lg:min-h-0 lg:flex-1">
        <SafeImage
          src={photo.src}
          alt={`Portrait of Tarunna Sen, ${photo.caption}`}
          width={imageSize[photo.src][0]}
          height={imageSize[photo.src][1]}
          className="ca-sharp-media absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
      </div>
      <figcaption className="ca-hand mt-1 shrink-0 text-center text-lg leading-tight text-[var(--ca-ink)]/70">
        {photo.caption}
      </figcaption>
    </motion.figure>
  );
}

export default function About() {
  const { about } = portfolio;

  return (
    <section id="about" className="ca-grid relative scroll-mt-24 pb-20 pt-10 sm:pb-28 sm:pt-16">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-4 pb-12 text-center sm:pb-16">
        <FadeInView y={16}>
          <p className="ca-hand text-2xl text-[var(--ca-ink)] sm:text-3xl">{about.label}</p>
        </FadeInView>
        <h2 className="mt-4">
          <LetterRevealInView
            text={about.title}
            className="ca-display text-6xl uppercase leading-[0.9] tracking-tight text-[var(--ca-ink)] sm:text-8xl"
          />
        </h2>
        <FadeInView delay={0.2} y={20}>
          <p className="ca-hand mt-5 max-w-xl text-2xl leading-snug text-[var(--ca-ink)]/75 sm:text-3xl">
            {about.blurb}
          </p>
        </FadeInView>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 px-4 sm:gap-14 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-stretch lg:gap-14 lg:px-12">
        <FadeInView delay={0.12} className="flex w-full flex-col items-center gap-8 lg:h-full lg:items-stretch lg:justify-between">
          <div className="flex w-full justify-center overflow-visible px-2 lg:min-h-0 lg:flex-1 lg:justify-start lg:pr-4">
            {about.photos.map((photo, i) => (
              <Polaroid key={photo.caption} photo={photo} delay={0.08 + i * 0.1} />
            ))}
          </div>
          <div className="flex w-full flex-wrap justify-center gap-2.5 lg:justify-start">
            {about.skills.map((skill) => (
              <span
                key={skill.label}
                className="ca-mono ca-hover-pop inline-flex items-center gap-2 border-[3px] border-white bg-[var(--ca-yellow-soft)] px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-[var(--ca-ink)] shadow-[0_4px_10px_rgba(25,21,16,0.18)] sm:text-sm"
                style={{ clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))" }}
              >
                {skill.label}
                <span className="inline-flex items-center gap-1.5">
                  {skill.logos.map((src) => (
                    <img
                      key={src}
                      src={src}
                      alt=""
                      className="h-4 w-4 object-contain sm:h-5 sm:w-5"
                      loading="lazy"
                      decoding="async"
                    />
                  ))}
                </span>
              </span>
            ))}
          </div>
        </FadeInView>

        <FadeInView className="h-full w-full">
          <div
            className="ca-hover-lift flex h-full w-full flex-col border-[3px] border-[var(--ca-ink)] bg-white p-4 text-left shadow-[4px_5px_0_rgba(25,21,16,0.18)] sm:p-5"
            style={{ clipPath: "polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 18px 100%, 0 calc(100% - 18px))" }}
          >
            <div
              className="border-[3px] border-[var(--ca-ink)] bg-[var(--ca-yellow)] px-4 py-4 sm:px-5 sm:py-5"
              style={{ clipPath: "polygon(0 10px, 10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)" }}
            >
              <p className="ca-mono text-base font-bold uppercase tracking-[0.2em] text-white sm:text-lg">
                {about.summaryLabel}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/95 sm:text-base">
                {about.summary}
              </p>
            </div>
            <div className="mt-4 space-y-3 px-1 text-justify text-sm leading-relaxed text-[var(--ca-ink)]/85 sm:mt-5 sm:space-y-3.5 sm:px-2 sm:text-[0.9375rem]">
              {about.more.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
            </div>
          </div>
        </FadeInView>
      </div>
    </section>
  );
}
