"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryImage = { thumb: string; large: string; huge: string; alt: string };

const clamp = (n: number) => Math.min(100, Math.max(0, n));

/** Click/tap to zoom, then move the pointer (or drag a finger) to pan across the weave. */
function ZoomPane({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [zoom, setZoom] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const ref = useRef<HTMLDivElement>(null);

  const move = useCallback((cx: number, cy: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos({ x: clamp(((cx - r.left) / r.width) * 100), y: clamp(((cy - r.top) / r.height) * 100) });
  }, []);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden bg-ivory-200 ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"} ${className}`}
      style={{ touchAction: zoom ? "none" : "auto" }}
      onClick={(e) => {
        if (!zoom) move(e.clientX, e.clientY);
        setZoom((z) => !z);
      }}
      onMouseMove={(e) => zoom && move(e.clientX, e.clientY)}
      onTouchMove={(e) => zoom && move(e.touches[0].clientX, e.touches[0].clientY)}
      onMouseLeave={() => setZoom(false)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        draggable={false}
        className="h-full w-full select-none object-cover transition-transform duration-200 ease-out"
        style={{ transform: zoom ? "scale(2.6)" : "scale(1)", transformOrigin: `${pos.x}% ${pos.y}%` }}
      />
      {!zoom && (
        <span className="pointer-events-none absolute bottom-3 right-3 bg-ivory/90 px-2.5 py-1 text-[10px] uppercase tracking-wider text-brand">
          Tap to zoom
        </span>
      )}
    </div>
  );
}

export default function ZoomGallery({ images, fallbackLabel }: { images: GalleryImage[]; fallbackLabel: string }) {
  const [active, setActive] = useState(0);
  const [full, setFull] = useState(false);

  useEffect(() => {
    if (!full) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFull(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [full]);

  if (images.length === 0) {
    return (
      <div className="placeholder-fabric flex aspect-[3/4] items-center justify-center">
        <span className="font-display text-2xl italic text-brand/60">{fallbackLabel}</span>
      </div>
    );
  }

  const cur = images[active];

  return (
    <div className="grid gap-3 md:grid-cols-[84px_1fr]">
      <div className="no-scrollbar order-2 flex gap-2 overflow-x-auto md:order-1 md:flex-col md:overflow-y-auto md:overflow-x-visible">
        {images.map((im, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`View image ${i + 1}`}
            aria-current={i === active}
            className={`h-20 w-16 shrink-0 overflow-hidden border-2 md:h-28 md:w-full ${i === active ? "border-brand" : "border-transparent opacity-70 hover:opacity-100"}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={im.thumb} alt="" className="h-full w-full object-cover" loading="lazy" />
          </button>
        ))}
      </div>

      <div className="order-1 md:order-2">
        <ZoomPane src={cur.large} alt={cur.alt} className="aspect-[3/4] w-full" />
        <button onClick={() => setFull(true)} className="mt-2 text-xs uppercase tracking-wider text-brand underline underline-offset-4">
          View full screen
        </button>
      </div>

      {full && (
        <div className="fixed inset-0 z-50 flex flex-col bg-ink/95" role="dialog" aria-modal="true" aria-label="Full screen image">
          <div className="flex items-center justify-between p-3 text-ivory">
            <span className="text-xs uppercase tracking-wider">{active + 1} / {images.length} · tap image to zoom</span>
            <button onClick={() => setFull(false)} className="flex h-11 w-11 items-center justify-center text-2xl" aria-label="Close">×</button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center p-2">
            <ZoomPane src={cur.huge} alt={cur.alt} className="h-full max-h-full w-auto max-w-full aspect-[3/4]" />
          </div>
          {images.length > 1 && (
            <div className="flex justify-center gap-3 p-3">
              <button className="btn-outline !border-ivory !text-ivory" onClick={() => setActive((a) => (a - 1 + images.length) % images.length)}>Prev</button>
              <button className="btn-outline !border-ivory !text-ivory" onClick={() => setActive((a) => (a + 1) % images.length)}>Next</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
