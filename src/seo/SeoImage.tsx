import type { ImgHTMLAttributes } from 'react';

type SeoImageSource = {
  srcSet: string;
  type: 'image/avif' | 'image/webp';
  media?: string;
};

type SeoImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  alt: string;
  title?: string;
  description?: string;
  sources?: SeoImageSource[];
};

export default function SeoImage({
  alt,
  title,
  description,
  sources = [],
  loading = 'lazy',
  decoding = 'async',
  ...imageProps
}: SeoImageProps) {
  return (
    <picture data-image-description={description}>
      {sources.map((source) => (
        <source
          key={`${source.type}-${source.srcSet}`}
          srcSet={source.srcSet}
          type={source.type}
          media={source.media}
        />
      ))}
      <img
        {...imageProps}
        alt={alt}
        title={title}
        loading={loading}
        decoding={decoding}
      />
    </picture>
  );
}
