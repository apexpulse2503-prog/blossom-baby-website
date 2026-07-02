# Production video renditions

Store reviewed files in `16x9`, `9x16` and `1x1`, and WebVTT files in `captions`. Register every rendition explicitly in `src/media/videoRegistry.ts`. No video is treated as published until a local MP4 or WebM path exists.
