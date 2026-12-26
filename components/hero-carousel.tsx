"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { heroSlides } from "@/lib/photos";

export function HeroCarousel({ children }: { children: ReactNode }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % heroSlides.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, []);

  const prev = () => setIndex((current) => (current - 1 + heroSlides.length) % heroSlides.length);
  const next = () => setIndex((current) => (current + 1) % heroSlides.length);

  return (
    <section className="relative min-h-[92vh] overflow-hidden bg-[var(--maroon)]">
      {heroSlides.map((slide, i) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fill
          priority={i === 0}
          sizes="100vw"
          className={`object-cover transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(42,16,10,0.28),rgba(42,16,10,0.72))]" />
      <div className="relative z-10">{children}</div>
      <button
        type="button"
        onClick={prev}
        className="absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 rounded-full bg-white/90 text-2xl text-[var(--maroon)] md:grid md:place-items-center"
        aria-label="Previous photo"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={next}
        className="absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 rounded-full bg-white/90 text-2xl text-[var(--maroon)] md:grid md:place-items-center"
        aria-label="Next photo"
      >
        ›
      </button>
      <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-2">
        {heroSlides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            aria-label={slide.label}
            onClick={() => setIndex(i)}
            className={`h-2.5 rounded-full ${i === index ? "w-8 bg-white" : "w-2.5 bg-white/50"}`}
          />
        ))}
      </div>
    </section>
  );
}
