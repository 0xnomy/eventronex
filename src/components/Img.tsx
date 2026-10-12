import { imageInfo } from "@/lib/images";
import { Photo } from "./Photo";

type Props = Omit<React.ComponentProps<typeof Photo>, "image"> & { src: string };

/** Server-side convenience: look up size + blur for a /public path and render it. */
export function Img({ src, ...rest }: Props) {
  return <Photo image={imageInfo(src)} {...rest} />;
}
