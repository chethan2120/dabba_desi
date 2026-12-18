import { useEffect, useState } from "react";
import { FALLBACK_IMAGE } from "@/lib/media";
import { cn } from "@/lib/utils";

type FoodImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
};

export function FoodImage({ src, alt, className, priority = false, width, height, srcSet, sizes }: FoodImageProps) {
  const [current, setCurrent] = useState(src);

  useEffect(() => {
    setCurrent(src);
  }, [src]);

  return (
    <img
      src={current}
      // Drop the srcset once we fall back, so the browser loads the fallback image.
      srcSet={current === src ? srcSet : undefined}
      sizes={current === src ? sizes : undefined}
      alt={alt}
      className={cn(className)}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      onError={() => {
        setCurrent((previous) => (previous === FALLBACK_IMAGE ? previous : FALLBACK_IMAGE));
      }}
    />
  );
}
