import { useState, type ComponentProps } from "react";

interface PortfolioImageProps extends Omit<ComponentProps<"img">, "src"> {
  src?: string;
  fallbackSrc: string;
}

export default function PortfolioImage({ src, fallbackSrc, ...imageProps }: PortfolioImageProps) {
  const [failedSource, setFailedSource] = useState<string>();
  const imageSource = src && failedSource !== src ? src : fallbackSrc;

  return (
    <img
      {...imageProps}
      src={imageSource}
      onError={() => {
        if (src && src !== fallbackSrc && failedSource !== src) setFailedSource(src);
      }}
    />
  );
}
