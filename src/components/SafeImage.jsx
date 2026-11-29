import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const FALLBACK = "/logo.svg?v=5";

export default function SafeImage({
  src,
  alt = "",
  className = "",
  zoomable = true,
  onClick,
  ...props
}) {
  const [current, setCurrent] = useState(src || FALLBACK);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setCurrent(src || FALLBACK);
  }, [src]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <img
        src={current}
        alt={alt}
        className={`img-fallback ${zoomable ? "cursor-zoom-in" : ""} ${className}`}
        onError={() => {
          if (current !== FALLBACK) setCurrent(FALLBACK);
        }}
        onClick={(e) => {
          onClick?.(e);
          if (zoomable && !e.defaultPrevented) setOpen(true);
        }}
        onKeyDown={
          zoomable
            ? (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setOpen(true);
                }
              }
            : undefined
        }
        role={zoomable ? "button" : undefined}
        tabIndex={zoomable ? 0 : undefined}
        {...props}
      />

      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--ca-ink)]/80 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={alt || "Zoomed image"}
            onClick={() => setOpen(false)}
          >
            <button
              type="button"
              aria-label="Close"
              className="ca-mono absolute right-4 top-4 border-2 border-white bg-[var(--ca-ink)] px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-white"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
            <img
              src={current}
              alt={alt}
              className="max-h-[90vh] max-w-[min(96vw,1100px)] object-contain shadow-[0_8px_40px_rgba(0,0,0,0.45)]"
              onClick={(e) => e.stopPropagation()}
            />
          </div>,
          document.body,
        )}
    </>
  );
}
