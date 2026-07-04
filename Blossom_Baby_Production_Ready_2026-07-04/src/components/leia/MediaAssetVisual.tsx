import { useState } from 'react';
import type { BaseMediaItem } from '../../media/types';
import { resolveMediaAsset } from '../../media/assets';
import AbstractVisual, { type AbstractVisualVariant } from '../AbstractVisual';

type MediaAssetVisualProps = {
  item: BaseMediaItem;
  fallback: AbstractVisualVariant;
  className?: string;
};

export default function MediaAssetVisual({
  item,
  fallback,
  className = '',
}: MediaAssetVisualProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const { thumbnailUrl } = resolveMediaAsset(item);

  if (!thumbnailUrl || failed) {
    return <AbstractVisual variant={fallback} title={item.title} className={className} />;
  }

  return (
    <div className={`relative overflow-hidden bg-bg ${className}`}>
      {!loaded && <AbstractVisual variant={fallback} title={item.title} className="absolute inset-0 w-full h-full" />}
      <img
        src={thumbnailUrl}
        alt={item.title}
        width="1280"
        height="720"
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`relative w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}
