import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

/** Renders an image and hides it cleanly if loading fails before or after hydration. */
export function SafeImage({ onError, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLImageElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    setHidden(false);
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setHidden(true);
    }
  }, [props.src]);

  if (hidden) return null;

  return (
    <img
      ref={ref}
      {...props}
      onError={(e) => {
        setHidden(true);
        onError?.(e);
      }}
    />
  );
}
