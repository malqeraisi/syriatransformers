function starPoints(cx: number, cy: number, outer: number, inner: number) {
  const points: string[] = [];
  for (let i = 0; i < 10; i += 1) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    points.push(`${cx + Math.cos(angle) * radius},${cy + Math.sin(angle) * radius}`);
  }
  return points.join(" ");
}

export function SyriaFlag({ className = "h-4 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 20" className={`${className} overflow-hidden rounded-[2px] ring-1 ring-black/25`} aria-hidden="true">
      <rect width="30" height="6.667" fill="#007A3D" />
      <rect y="6.667" width="30" height="6.667" fill="#FFFFFF" />
      <rect y="13.333" width="30" height="6.667" fill="#000000" />
      <polygon points={starPoints(9.2, 10, 2.35, 0.95)} fill="#CE1126" />
      <polygon points={starPoints(15, 10, 2.35, 0.95)} fill="#CE1126" />
      <polygon points={starPoints(20.8, 10, 2.35, 0.95)} fill="#CE1126" />
    </svg>
  );
}
