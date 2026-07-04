# Media replacement guide

## Videos

Use `/public/videos/{hero,leia,vision,healthcare,advertisers,investors,community}/`. For each slot export `16x9`, `9x16` and `1x1` renditions as MP4 H.264 and WebM, a reviewed JPEG/WebP poster and thumbnail, and WebVTT captions. Do not commit zero-byte placeholder media. Add the final root-relative paths to `src/media/videoRegistry.ts`; no component change is required.

Recommended limits: hero poster below 150 KB, other posters below 100 KB, mobile video bitrate 1.5–3 Mbps, desktop 3–6 Mbps. Strip metadata and test captions, autoplay policy, controls and reduced-motion behavior.

## Application screenshots

Use `/public/app/{pregnancy,baby,mom,leia,family,community,healthcare}/{mobile,tablet,desktop}/screen.webp` with `screen.jpg` fallback. Register reviewed paths in `src/media/appScreens.ts`. `AppScreenshotGallery` provides responsive layout, keyboard-closing lightbox, lazy loading and a branded fallback when no capture exists.

## Leia

Only the canonical files already referenced by `src/content/mediaRegistry.ts` may represent Leia. New approved poses must preserve the same face, red hair, glasses, age and light visual language, then be added to the same registry.

## Packages

Press: `/public/press/blossom-baby-press-kit.zip`. Brand: `/public/brand/blossom-baby-brand-assets.zip`. Investor: `/public/investors/blossom-baby-investor-package.pdf`. Media kit: `/public/media-kit/blossom-baby-media-kit.pdf`. After legal/content approval, set `file` and `status: 'ready'` in `src/media/downloadRegistry.ts`.

RC3 applies immutable deployment caching to `/videos`, `/app`, `/press`, `/brand`, `/investors` and `/media-kit`, and allows JPEG/AVIF/manifest assets in the offline runtime cache. Replace files by stable versioned names or purge the CDN when overwriting an existing production path.
