import Image from "next/image";

const photos = ["/gallery/event-01.jpg", "/gallery/event-02.jpg", "/gallery/event-03.jpg", "/gallery/event-04.jpg"] as const;

export function ImagePlaceholder({ label, index }: { label: string; index: number }) {
  const src = photos[index % photos.length];

  return (
    <Image
      src={src}
      alt={label}
      fill
      sizes="(max-width: 640px) 220px, 400px"
      className="object-cover"
    />
  );
}
