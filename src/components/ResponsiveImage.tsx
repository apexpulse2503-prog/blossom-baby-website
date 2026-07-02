import type { ImgHTMLAttributes } from 'react';
import { responsiveImageSources } from '../content/mediaRegistry';

type ResponsiveImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
};

export default function ResponsiveImage({
  src,
  sizes,
  ...props
}: ResponsiveImageProps) {
  const optimized = responsiveImageSources[src];
  return (
    <img
      {...props}
      src={src}
      srcSet={optimized?.srcSet}
      sizes={sizes ?? optimized?.sizes}
    />
  );
}
