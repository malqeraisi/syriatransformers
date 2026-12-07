import Image from "next/image";

export function BrandLogo({ variant }: { variant: "nav" | "hero" | "footer" }) {
  const frame =
    variant === "nav"
      ? "h-16 w-16 transition duration-300 hover:scale-110 sm:h-20 sm:w-20"
      : variant === "footer"
        ? "h-10 w-10 sm:h-12 sm:w-12"
        : "mx-auto h-52 w-52 object-contain drop-shadow-2xl sm:h-64 sm:w-64 md:h-72 md:w-72";

  return (
    <Image
      src="/logo.png"
      alt={variant === "hero" ? "Syria Transformers" : ""}
      width={512}
      height={512}
      priority={variant === "hero" || variant === "nav"}
      aria-hidden={variant === "hero" ? undefined : true}
      className={`${frame} shrink-0 object-contain`}
    />
  );
}
