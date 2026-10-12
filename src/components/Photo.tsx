import Image from "next/image";
import type { ImageInfo } from "@/lib/images";

type Props = {
  image: ImageInfo;
  alt: string;
  sizes: string;
  className?: string;
  fill?: boolean;
  priority?: boolean;
  style?: React.CSSProperties;
};

/** next/image with blur placeholder from precomputed metadata. Safe in client components. */
export function Photo({ image, alt, sizes, className, fill, priority, style }: Props) {
  const common = {
    src: image.src,
    sizes,
    className,
    style,
    priority,
    placeholder: image.blurDataURL ? ("blur" as const) : ("empty" as const),
    blurDataURL: image.blurDataURL,
  };
  return fill ? (
    <Image {...common} alt={alt} fill />
  ) : (
    <Image {...common} alt={alt} width={image.width} height={image.height} />
  );
}
