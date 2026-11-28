"use client";

import Image from "next/image";
import Lightbox, {
  isImageFitCover,
  isImageSlide,
  useLightboxProps,
  useLightboxState,
  type RenderSlideProps,
  type SlideImage,
} from "yet-another-react-lightbox";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/counter.css";

type NextSlide = SlideImage & { width: number; height: number; blurDataURL?: string };

function NextJsImage({ slide, offset, rect }: RenderSlideProps) {
  const {
    on: { click },
    carousel: { imageFit },
  } = useLightboxProps();
  const { currentIndex } = useLightboxState();

  if (!isImageSlide(slide) || typeof slide.width !== "number" || typeof slide.height !== "number") return undefined;
  const s = slide as NextSlide;
  const cover = isImageFitCover(s, imageFit);
  const width = !cover ? Math.round(Math.min(rect.width, (rect.height / s.height) * s.width)) : rect.width;
  const height = !cover ? Math.round(Math.min(rect.height, (rect.width / s.width) * s.height)) : rect.height;

  return (
    <div style={{ position: "relative", width, height }}>
      <Image
        fill
        alt={s.alt ?? ""}
        src={s.src}
        loading="eager"
        draggable={false}
        placeholder={s.blurDataURL ? "blur" : "empty"}
        blurDataURL={s.blurDataURL}
        style={{ objectFit: cover ? "cover" : "contain", cursor: click ? "pointer" : undefined }}
        sizes={`${Math.ceil((width / window.innerWidth) * 100)}vw`}
        onClick={offset === 0 ? () => click?.({ index: currentIndex }) : undefined}
      />
    </div>
  );
}

export default function LightboxView({
  slides,
  index,
  onClose,
}: {
  slides: NextSlide[];
  index: number;
  onClose: () => void;
}) {
  return (
    <Lightbox
      open={index >= 0}
      index={Math.max(0, index)}
      close={onClose}
      slides={slides}
      plugins={[Counter]}
      render={{ slide: NextJsImage }}
      controller={{ closeOnBackdropClick: true }}
      styles={{ container: { backgroundColor: "rgba(12, 12, 11, 0.96)" } }}
    />
  );
}
