import Image from "next/image";
import { withBasePath } from "@/lib/base-path";

type SiteImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
};

export function SiteImage({
  src,
  alt,
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
  preload = false,
}: SiteImageProps) {
  return (
    <Image
      src={withBasePath(src)}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      className={className ?? "object-cover"}
    />
  );
}
