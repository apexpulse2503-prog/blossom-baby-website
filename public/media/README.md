# Blossom Baby media library

This directory is the public, same-origin home for production website and Leia media. Keep filenames lowercase, ASCII and kebab-case. Do not place private source files, consent records, contracts, raw interviews or unlicensed assets here.

## Directory map

- `leia/images/` — approved Leia portraits, illustrations and editorial stills.
- `leia/videos/` — horizontal Leia videos.
- `leia/shorts/` — vertical short-form videos.
- `leia/podcast/` — podcast covers and compressed public audio.
- `leia/thumbnails/` — video, short and episode thumbnails.
- `website/hero/` — responsive Home hero variants.
- `website/sections/` — general section photography.
- `website/community/` — consent-cleared community photography.
- `website/healthcare/` — reviewed healthcare-partner imagery.
- `website/advertisers/` — advertiser-page visuals.
- `website/investors/` — investor-page diagrams and visuals.
- `app/screens/` — approved Pregnancy, Baby, Mom, Leia, Family, Community and Healthcare screen exports; use `mobile`, `tablet` and `desktop` suffixes.
- `videos/{16x9,9x16,1x1}/` — approved MP4/WebM renditions registered in `src/media/videoRegistry.ts`.
- `videos/captions/` — reviewed WebVTT captions matching the registered video locale.
- `social/{instagram,tiktok,youtube,telegram}/` — export-ready social assets, not source files.

## Recommended delivery formats

| Asset | Preferred format | Recommended size |
| --- | --- | --- |
| Hero image | AVIF + WebP, PNG/JPEG fallback | 640, 1024, 1280 and 1536 px wide; 3:2 |
| Section image | AVIF/WebP | 1200–1600 px wide |
| Video thumbnail | WebP/JPEG | 1280×720 |
| Short thumbnail | WebP/JPEG | 1080×1920 |
| Leia video | MP4 H.264; optional WebM | 1920×1080, optimized for web |
| Leia short | MP4 H.264 | 1080×1920 |
| Podcast cover | WebP/JPEG | 3000×3000 master, web derivative ≤1200 px |
| Podcast audio | MP3 or M4A/AAC | 128–192 kbps |

Strip unnecessary metadata, preserve meaningful alt text in the catalog, and keep initial-page images compressed. Hero variants should normally stay below 150 KB each; card thumbnails should normally stay below 100 KB.

## Connecting a real asset

1. Copy the approved file to the relevant directory.
2. Add its root-relative path (for example `/media/leia/videos/newborn-sleep-signals.mp4`) to the matching item in `src/media/repository.ts`.
3. Set `assetStatus: 'ready'` only after the file exists and has been tested.
4. For video, set `mediaUrl` and optionally `thumbnail`. For podcast, set `audioUrl` and optionally `thumbnail`.
5. Change catalog `status` to `published` only after editorial, rights, privacy and medical review.
6. Run `npm run validate`, open the media page at mobile and desktop sizes, and confirm that no network request returns 404.

App screenshots are connected in `src/media/appScreens.ts`. Video files are never inferred from filenames: add both MP4/WebM paths and captions to `src/media/videoRegistry.ts`; until then the local reviewed poster remains visible and the player makes no broken request.

When an asset is absent or fails to load, the UI intentionally keeps a local abstract visual and a planned/Coming Soon state.
