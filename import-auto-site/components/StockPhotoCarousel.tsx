"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, TouchEvent } from "react";

type Slide = { src: string; caption: string };
type Props = { vehicle: string; slides: readonly [Slide, ...Slide[]] };

export default function StockPhotoCarousel({ vehicle, slides }: Props) {
  const [active, setActive] = useState(0);
  const strip = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[active];
  const canNavigate = slides.length > 1;

  useEffect(() => {
    const thumbnails = strip.current;
    const selected = thumbnails?.querySelector<HTMLButtonElement>('[aria-current="true"]');
    if (!thumbnails || !selected) return;

    const left = selected.offsetLeft;
    const right = left + selected.offsetWidth;
    if (left < thumbnails.scrollLeft) {
      thumbnails.scrollLeft = left;
    } else if (right > thumbnails.scrollLeft + thumbnails.clientWidth) {
      thumbnails.scrollLeft = right - thumbnails.clientWidth;
    }
  }, [active]);

  function step(direction: -1 | 1) {
    setActive(index => (index + direction + slides.length) % slides.length);
  }

  function handleKey(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      step(event.key === "ArrowLeft" ? -1 : 1);
    }
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setActive(event.key === "Home" ? 0 : slides.length - 1);
    }
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    const point = event.touches[0];
    touchStart.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    const point = event.changedTouches[0];
    if (!start || !point) return;

    const dx = point.clientX - start.x;
    const dy = point.clientY - start.y;
    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy)) {
      step(dx < 0 ? 1 : -1);
    }
  }

  const arrowClass = "absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-[#07152f]/85 text-2xl leading-none text-white ring-1 ring-white/50 transition hover:bg-[#07152f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:size-12";

  return (
    <section
      aria-label={`Фотографии ${vehicle}`}
      aria-roledescription="карусель"
      onKeyDown={handleKey}
    >
      <div
        className="relative aspect-[4/3] max-h-[34rem] touch-pan-y overflow-hidden rounded-2xl bg-[#07152f] sm:aspect-[16/10]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => { touchStart.current = null; }}
      >
        <Image
          key={slide.src}
          src={slide.src}
          alt={`${vehicle}, ${slide.caption}`}
          fill
          loading="eager"
          unoptimized
          className="object-contain"
          draggable={false}
        />
        {canNavigate && (
          <>
            <button type="button" className={`${arrowClass} left-2 sm:left-4`} aria-label="Предыдущая фотография" onClick={() => step(-1)}>
              <span aria-hidden="true">‹</span>
            </button>
            <button type="button" className={`${arrowClass} right-2 sm:right-4`} aria-label="Следующая фотография" onClick={() => step(1)}>
              <span aria-hidden="true">›</span>
            </button>
          </>
        )}
      </div>

      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-1 text-sm text-slate-600">
        <p aria-live="polite" aria-atomic="true">
          <span className="mr-2 font-bold tabular-nums text-[#07152f]">{active + 1} / {slides.length}</span>
          {slide.caption}
        </p>
        <a
          href={slide.src}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-blue-800 underline-offset-2 hover:underline"
        >
          Открыть в полном размере
        </a>
      </div>

      {canNavigate && (
        <div ref={strip} className="relative mt-3 flex gap-2 overflow-x-auto px-1 pt-1 pb-2" aria-label="Миниатюры фотографий">
          {slides.map(({ src, caption }, index) => (
            <button
              type="button"
              key={src}
              onClick={() => setActive(index)}
              aria-label={`Фото ${index + 1}: ${caption}`}
              aria-current={index === active ? "true" : undefined}
              className="relative h-14 w-[74px] shrink-0 overflow-hidden rounded-lg bg-slate-200 opacity-75 ring-1 ring-slate-300 transition hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 aria-[current=true]:opacity-100 aria-[current=true]:ring-2 aria-[current=true]:ring-blue-700"
            >
              <Image src={src} alt="" fill sizes="74px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
