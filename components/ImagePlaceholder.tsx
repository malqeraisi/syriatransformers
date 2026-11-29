export function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="flex h-full w-full items-center justify-center border border-dashed border-white/25 bg-surface px-3 text-center"
    >
      <span className="text-xs font-medium uppercase leading-tight tracking-wide text-subtle">{label}</span>
    </div>
  );
}
