export function Motifs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -start-16 top-10 h-56 w-56 rounded-full border border-line" />
      <div className="absolute -end-12 bottom-8 h-40 w-40 rounded-full border border-dashed border-line" />
      <div
        className="absolute end-[12%] top-[22%] h-12 w-28 bg-green/35"
        style={{ clipPath: "polygon(14% 0, 100% 0, 86% 100%, 0 100%)" }}
      />
      <div className="absolute bottom-[16%] start-[8%] h-1.5 w-16 bg-red" />
    </div>
  );
}
