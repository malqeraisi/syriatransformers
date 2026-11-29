import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import type { Dictionary } from "@/lib/content";

const slots = [1, 2, 3, 4, 5, 6];

export function Gallery({ t }: { t: Dictionary }) {
  return (
    <section id="characters" className="section relative overflow-hidden bg-elevated">
      <div className="shell text-center">
        <h2 className="text-[29px] font-bold leading-[1.2] text-fg lg:text-4xl">{t.gallery.title}</h2>
        <p className="mx-auto mt-3 max-w-measure text-base text-muted lg:text-lg">{t.gallery.subtitle}</p>
      </div>
      <div className="relative z-10 mt-8 flex gap-4 overflow-x-auto px-5 py-2 md:mt-10 md:gap-6 md:px-8 xl:px-16">
        {slots.map((slot) => (
          <figure key={slot} className="relative aspect-[3/4] w-[200px] shrink-0 overflow-hidden rounded-md border border-line bg-surface shadow-card sm:w-[240px]">
            <ImagePlaceholder label={`GALLERY IMAGE ${String(slot).padStart(2, "0")}`} />
          </figure>
        ))}
      </div>
    </section>
  );
}
