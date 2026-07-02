# Content deployment

1. Upload reviewed videos, captions and app captures to the documented `public` slots.
2. Add only existing root-relative paths to `videoRegistry`, `appScreenRegistry` and `downloadRegistry`.
3. Add official social URLs to the deployment environment and keep the feature flag disabled.
4. Run `npm run validate` and preview EN, UK, RU, PL, DE, ES, AR and HE.
5. Test 320, 390, 768, 1024 and 1440 px; open/close screenshot lightboxes with pointer, Escape and keyboard focus.
6. Confirm absent video stays poster-only, absent screenshots show the branded fallback, unavailable packages route to request/contact, and disabled social controls have no destination.
7. Inspect network responses for 404s, correct MIME types, cache headers and no external media origins.
8. Enable official social links and downloadable files only after legal, rights, privacy and claim review.

Files changed for replacement without component edits: `src/media/videoRegistry.ts`, `src/media/appScreens.ts`, `src/media/downloadRegistry.ts`, and deployment ENV values. The canonical Leia registry requires a deliberate identity review before any image path changes.

