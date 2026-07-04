# TASK 01 — Image Visibility Report

## Result

The project was audited component by component for image elements, fixed-height media
frames, aspect-ratio wrappers, overflow clipping, and `object-cover` usage.

No image, section, page, animation, component, navigation item, or content block was
removed or replaced.

## Files changed

- `src/components/Hero.tsx`
  - Preserved the existing hero artwork.
  - Increased the hero media stage to 130% of the viewport height.
  - Added a soft ambient copy behind the original image.
  - Changed the visible image to `object-contain` so the complete family scene remains visible.

- `src/components/WhoIsLeia.tsx`
  - Preserved the existing 4:5 Leia card and layout.
  - Changed the portrait from `object-cover` to `object-contain`.
  - Added a subtle background treatment for safe aspect-ratio spacing.

- `src/components/VisionSection.tsx`
  - Increased the main image frame from 24rem to 32–34rem.
  - Added an ambient background layer.
  - Changed the visible family image to `object-contain`.

- `src/components/EcosystemSection.tsx`
  - Increased all six card image frames from 11rem to 15–16rem.
  - Changed card imagery to `object-contain`.
  - Reduced hover zoom from 1.05 to 1.02 to preserve the existing animation with less cropping.
  - Reused each card’s existing color token as the frame background.

- `src/components/MeetLeiaAI.tsx`
  - Increased the Leia frame from 24rem to 34–36rem.
  - Changed the full-body Leia artwork to `object-contain`.
  - Added a soft ambient fill layer behind the portrait.

- `src/components/LeiaStory.tsx`
  - Increased all timeline image frames from 14rem to 20–21rem.
  - Changed story imagery to `object-contain`.
  - Preserved existing image focal-position values and overlays.

- `src/components/HealthcareNetwork.tsx`
  - Increased the hero image from 18–24rem to 26–32rem.
  - Changed the full-body Leia artwork to `object-contain`.
  - Positioned Leia to the right on larger screens to preserve the existing text overlay.
  - Added an ambient fill layer behind the portrait.

- `src/components/CommunitySection.tsx`
  - Increased the community frame from 20rem to 28–30rem.
  - Changed the visible family image to `object-contain`.
  - Added an ambient fill layer behind the original image.

- `src/components/EarlyAccess.tsx`
  - Increased the decorative image layer from 8rem to 11rem.
  - Changed the decorative image to `object-contain`.

- `src/components/FinalCTA.tsx`
  - Increased vertical image-stage space by approximately 31%.
  - Changed the visible family image to `object-contain`.
  - Added an ambient background copy to preserve full-width visual coverage.

- `src/components/AdvertisersSection.tsx`
  - Contains no image container.
  - Removed one unused icon import found during validation; rendered content is unchanged.

## Images improved

- Main Hero family scene
- Who Is Leia portrait
- Vision family image
- Six ecosystem card images
- Meet Leia AI full-body artwork
- Five Leia Story timeline images
- Healthcare Network full-body Leia artwork
- Community family image
- Early Access decorative image
- Final CTA family background

## Intentionally unchanged

Small circular avatars in Hero, App Showcase, Early Access, Healthcare, and Community
remain `object-cover`. These are face-focused UI thumbnails rather than character or
scene containers; converting them to `object-contain` would make faces too small and
introduce empty corners.

## Remaining image issues

- The hero source asset is itself a complete website screenshot containing navigation,
  text, buttons, and a lower feature panel. The full source is now visible, but those
  baked-in interface elements overlap the live hero interface. Fixing that would require
  replacing or editing the source image, which TASK 01 explicitly forbids.
- Remote Pexels imagery depends on network availability. Local fallbacks were not added
  because that would change the project’s asset system.
- Extremely narrow screens may show more ambient background around wide family photos.
  This is intentional and preferable to cutting people out.

## Verification

- `npm run typecheck` — passed
- `npm run lint` — passed
- `npm run build` — passed
- Desktop production preview — checked
- Mobile production preview at 390 × 844 — checked
- Local image assets were preserved without modification
