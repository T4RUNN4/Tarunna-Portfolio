import { useEffect, useState } from "react";
import portfolio from "../data/portfolio";

function Bubble({ text, className, startDelay }) {
  return (
    <span className={className}>
      {[...text].map((char, i) => (
        <span
          key={`${char}-${i}`}
          className="ca-splash-char inline-block"
          style={{ animationDelay: `${startDelay + i * 0.045}s` }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

async function waitForFonts(timeoutMs = 2500) {
  if (!document.fonts) return;
  try {
    await Promise.race([
      Promise.all([
        document.fonts.load("800 48px Handjet"),
        document.fonts.load('400 24px "Just Me Again Down Here"'),
        document.fonts.load('700 14px "DM Mono"'),
        document.fonts.load("600 16px Inter"),
        document.fonts.ready,
      ]),
      new Promise((resolve) => setTimeout(resolve, timeoutMs)),
    ]);
  } catch {
    // shortcut: font load can reject on some mobile browsers, finish splash anyway
  }
}

export default function Splash({ onDone }) {
  const { splash } = portfolio;
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let finished = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Keep a visible beat even with reduce-motion so mobile still gets the loader
    const minMs = reduce ? 900 : 1700;
    const hardMaxMs = 3200;
    const started = performance.now();
    let waitTimer = 0;

    const finish = () => {
      if (cancelled || finished) return;
      finished = true;
      setLeaving(true);
      window.setTimeout(() => {
        if (!cancelled) onDone();
      }, reduce ? 200 : 450);
    };

    const hard = window.setTimeout(finish, hardMaxMs);

    (async () => {
      await waitForFonts();
      if (cancelled || finished) return;
      const wait = Math.max(0, minMs - (performance.now() - started));
      waitTimer = window.setTimeout(() => {
        window.clearTimeout(hard);
        finish();
      }, wait);
    })();

    return () => {
      cancelled = true;
      window.clearTimeout(hard);
      window.clearTimeout(waitTimer);
    };
  }, [onDone]);

  return (
    <div
      className={`ca-splash ca-grid pointer-events-none fixed inset-0 z-[80] grid place-items-center ${leaving ? "is-leaving" : ""}`}
      aria-hidden
    >
      <Bubble
        text={splash.hello}
        startDelay={0.15}
        className="ca-splash-b1 col-start-1 row-start-1 rounded-2xl rounded-tl-none border-2 border-[var(--ca-ink)] bg-[var(--ca-yellow)] px-4 py-3 text-3xl font-medium leading-[1.1] text-white sm:text-[2.5rem]"
      />
      <Bubble
        text={splash.found}
        startDelay={0.95}
        className="ca-splash-b2 col-start-1 row-start-1 rounded-2xl rounded-tl-none border-2 border-[var(--ca-ink)] bg-[var(--ca-yellow)] px-4 py-3 text-3xl font-medium leading-[1.1] text-white sm:text-[2.5rem]"
      />
    </div>
  );
}
