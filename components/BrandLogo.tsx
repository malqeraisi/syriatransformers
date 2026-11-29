import Image from "next/image";

export function BrandLogo({ variant }: { variant: "nav" | "hero" }) {
  const frame =
    variant === "nav"
      ? "h-12 w-12 lg:h-14 lg:w-14"
      : "mx-auto h-36 w-36 sm:h-48 sm:w-48 md:h-56 md:w-56";

  return (
    <Image
      src="/logo.png"
      alt={variant === "hero" ? "Syria Transformers" : ""}
      width={512}
      height={512}
      priority={variant === "hero"}
      aria-hidden={variant === "nav" ? true : undefined}
      className={`${frame} shrink-0 object-contain`}
    />
  );
}
