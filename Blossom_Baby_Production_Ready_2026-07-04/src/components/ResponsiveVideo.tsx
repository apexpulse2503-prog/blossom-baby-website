import { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import type { VideoAspect } from '../media/videoRegistry';
import { resolveVideo } from '../media/videoService';
import type { ProductionVideo } from '../media/videoRegistry';

type Props = {
  video: ProductionVideo;
  aspect?: VideoAspect;
  title: string;
  unavailableLabel: string;
  retryLabel: string;
  className?: string;
};

export default function ResponsiveVideo({ video, aspect = '16:9', title, unavailableLabel, retryLabel, className = '' }: Props) {
  const asset = resolveVideo(video, aspect);
  const [state, setState] = useState<'poster' | 'loading' | 'playing' | 'error'>('poster');
  const ratio = aspect === '9:16' ? 'aspect-[9/16]' : aspect === '1:1' ? 'aspect-square' : 'aspect-video';

  if (!asset.available) {
    return <figure className={`${ratio} ${className} relative overflow-hidden bg-text-primary`}><img src={asset.poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-75"/><span className="absolute inset-0 bg-gradient-to-t from-text-primary/75 to-transparent"/><figcaption className="absolute inset-x-4 bottom-4 text-white"><span className="inline-flex items-center gap-2 text-sm font-semibold"><Play size={16}/>{title}</span><span className="block text-xs text-white/75 mt-1">{unavailableLabel}</span></figcaption></figure>;
  }

  return <div className={`${ratio} ${className} relative overflow-hidden bg-text-primary`}>
    {state !== 'playing' && <button type="button" aria-label={title} onClick={() => setState('loading')} className="absolute inset-0 z-10 w-full"><img src={asset.poster} alt="" className="absolute inset-0 h-full w-full object-cover"/><span className="absolute inset-0 grid place-items-center"><span className="grid h-14 w-14 place-items-center rounded-full glass text-white"><Play/></span></span></button>}
    <video controls playsInline preload={video.preload} poster={asset.poster} onCanPlay={() => setState('playing')} onError={() => setState('error')} className="h-full w-full object-cover">
      {asset.webm && <source src={asset.webm} type="video/webm"/>}{asset.mp4 && <source src={asset.mp4} type="video/mp4"/>}{asset.captions && <track kind="captions" src={asset.captions} srcLang="en" label="English"/>}
    </video>
    {state === 'error' && <button type="button" onClick={() => setState('poster')} className="absolute inset-0 z-20 grid place-items-center bg-text-primary/80 text-white"><span className="inline-flex items-center gap-2"><RotateCcw size={16}/>{retryLabel}</span></button>}
  </div>;
}
