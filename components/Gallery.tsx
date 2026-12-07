"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { Reveal } from "@/components/Reveal";
import type { Dictionary } from "@/lib/content";

const slots = [1, 2, 3, 4];

export function Gallery({ t }: { t: Dictionary }) {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);
  const loop = [...slots, ...slots];

  useEffect(() => {
    const track = trackRef.current;
    if (!track || reduce) return;

    const measure = () => {
      const cards = track.children;
      const next = cards[cards.length / 2] as HTMLElement | undefined;
      const first = cards[0] as HTMLElement | undefined;
      if (!first || !next) return;
      setShift(next.offsetLeft - first.offsetLeft);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [reduce]);

  return (
    <section id="characters" className="overflow-hidden bg-gray-100 py-12 sm:py-16 md:py-24">
      <Reveal className="shell mb-8 text-center sm:mb-12 md:mb-16">
        <h2 className="px-4 text-3xl font-bold text-night sm:text-4xl md:text-5xl">{t.gallery.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl px-4 text-base text-gray-500 sm:text-lg md:text-xl">{t.gallery.subtitle}</p>
      </Reveal>
      <div dir="ltr" className={`mt-8 w-full sm:mt-10 ${reduce ? "overflow-x-auto" : "overflow-hidden"}`}>
        <motion.div
          ref={trackRef}
          className={`flex w-max gap-4 sm:gap-6 ${reduce ? "px-4" : ""}`}
          animate={reduce || shift === 0 ? undefined : { x: [0, -shift] }}
          transition={reduce || shift === 0 ? undefined : { duration: 28, repeat: Infinity, ease: "linear", repeatType: "loop" }}
        >
          {(reduce ? slots : loop).map((slot, index) => (
            <figure
              key={`${slot}-${index}`}
              className="relative h-[350px] w-[280px] shrink-0 overflow-hidden rounded-xl border-2 border-white sm:h-[450px] sm:w-[350px] sm:rounded-2xl sm:border-4 md:h-[500px] md:w-[400px]"
            >
              <ImagePlaceholder label={`GALLERY IMAGE ${String(slot).padStart(2, "0")}`} index={slot - 1} />
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
