# Latest About and contact update

Added the supplied About film as `public/videos/about.mp4`: 1280 x 720 H.264, 21.96 seconds, approximately 4.2 MB (original approximately 94 MB). Audio track removed and poster generated; original file preserved. Native Chromium playback verifies automatic muted playback when visible, looping across the clip end, no controls and off-screen pause. Reduced-motion/data-saving visitors get a still fallback.

Contact now shows only accessible icons for email, phone, WhatsApp, Instagram and YouTube, with aria-labels and tooltips. Verified all five destinations, including https://wa.me/917696465005. Corrected YouTube label capitalization so its brand icon and footer link render properly.

# Current update validation

- Replaced the hero with the supplied willy2_1.mp4. Preserved the original source; optimized the web copy from 57,422,496 bytes at 3840 x 2160 to 15,799,789 bytes at 1920 x 1080, H.264/yuv420p, fast-start and no audio. Duration: 12.88 seconds.
- Generated a new poster from the replacement. Chromium native playback verifies muted autoplay and looping across the clip end. No playback button or native controls are displayed, as requested; reduced-motion and data-saving handling remain.
- Removed the entire expertise section and its data. Work now contains only its heading and the gallery, with 12 films in the requested order. All six new titles and thumbnails were retrieved from YouTube.
- Configured owner-provided Instagram, phone, email and YouTube channel links. Instagram is a contact/social profile, not a film card.
- Updated tests for 12 projects and removal of controls. ESLint, four unit tests, TypeScript/production build and all four Chromium browser tests pass. The browser tests include every requested viewport width, gallery destinations, contact links, absence of expertise, Work wording, image errors and blocked autoplay/reduced motion.
- Physical-device testing and a new cross-engine native-video check were not performed. Existing historical cross-browser results below apply to the earlier implementation.
- No commit, push or deployment performed.

# Historical validation before this update

# Validation report

Validated in the Windows development environment on 11 December 2026. No commit, push, repository creation or deployment was performed.

## Verified

- TypeScript: `npm run typecheck` passes.
- ESLint: `npm run lint` passes.
- Unit tests: four tests pass for repository-relative assets, thumbnail quality order, all six supplied video IDs/destinations, and contact validation.
- Vite production build passes. JavaScript is approximately 354 kB / 121 kB gzip; CSS approximately 20 kB / 6 kB gzip. Fonts are self-hosted.
- Dependency audit after the patched test-runner update: zero reported vulnerabilities.
- Chromium, Firefox and WebKit: gallery links, six cards, graceful missing-media behavior, mobile navigation, responsive layout and image-error fallbacks pass.
- Final combined browser run passed 11 of 12 checks; WebKit's twelve-width case exceeded the original 30-second total test budget. Its timeout was raised to 60 seconds and the targeted rerun passed. All twelve browser cases have passing results; this is not a claim that the original combined run was entirely green.
- All requested widths checked in browser emulation: 320, 360, 375, 390, 430, 768, 1024, 1280, 1366, 1440, 1920, 2560 pixels. No horizontal overflow. Grid is one column below 768px, two columns through 1100px, three columns above 1100px.
- Video-control tests use mocked HTMLMediaElement playback: muted/loop/autoplay/playsinline/no-controls attributes, rejected autoplay, resume, pause and reduced-motion suppression pass in all three engines. Firefox is checked through the playsinline HTML attribute because it does not expose the DOM property.
- Actual public titles for all six supplied films were fetched through YouTube oEmbed. Actual thumbnails were downloaded to the static public assets (roughly 431 kB total); cards retain dynamic remote quality fallbacks.
- Production preview at `http://127.0.0.1:4175/portfolio-check/` was checked in Chromium. All six local thumbnails load above placeholder resolution, with no JavaScript errors or failed local HTTP responses. This verifies JavaScript, CSS, fonts and image resolution under a repository subdirectory.
- Desktop (1440px) and mobile (390px) screenshots inspected. No runtime page errors during screenshot inspection.

## Fixes from validation

Self-hosted fonts replace unreliable remote font loading. Small-screen heading sizing and grid minimum widths prevent overflow at 320px, including the font-loading phase. Scroll animations now keep off-screen content visible until an animation starts. Unit and browser test discovery are separated. The test runner was upgraded to remove reported dependency advisories. Invalid phone strings are omitted.

## Limits and owner inputs

Update after receiving owner footage: copied the supplied WhatsApp MP4 to `public/videos/hero.mp4` and extracted `public/images/hero-poster.webp`. Chromium native playback verified automatic muted start, pause/resume and looping across the end of the clip. Dimensions: 1024 × 576; duration: 12.944 seconds; size: 2,485,405 bytes. Original source preserved. The earlier missing-footage and mocked-only limitations below describe initial validation; native Chromium playback is now verified. Real-device and other-engine native playback checks remain outstanding.

- Hero footage and poster are now configured. No optional mobile-specific footage or portrait was provided. Mobile uses the same video with cover cropping; the lens illustration remains intentional.
- Actual codec playback, continuous looping, autoplay policy on real devices, crop suitability, compression quality and poster extraction need verification with the owner's footage. Mocked playback tests do not prove native media playback.
- FFmpeg is not available as a normal command on PATH here, so the media-preparation conversion branch has not been exercised with real footage. Without FFmpeg, the script can verify an MP4 container but cannot prove codec compatibility.
- Email, phone, WhatsApp, social profiles and location are unset. Corresponding links are hidden. The supplied biography and expertise remain draft/proposed content awaiting owner approval.
- Browser tests use desktop engines and viewport emulation; no physical-device testing was performed.
- GitHub Actions has been configured but has not run on GitHub. Publication requires the owner's chosen repository and explicit authorization.

## Repeat checks

```powershell
npm.cmd ci
npm.cmd run typecheck
npm.cmd run lint
npm.cmd test
npm.cmd run build
npx.cmd playwright install chromium firefox webkit
npm.cmd run test:browser
```

For optional visual inspection, start `npm.cmd run dev` then run `node scripts/inspect-local.mjs`. Screenshots go into ignored `test-results/`. For a repository-path build/preview, use the README instructions, then run `node scripts/verify-production.mjs` with its preview URL as the optional argument. Browser execution may need permission outside the sandbox; Firefox stalled in the sandbox here and passed when launched outside it.
