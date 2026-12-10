---
name: eastway-playwright-ui-qa
description: Run Playwright UI and accessibility QA on the Eastway Logistics landing page across desktop, tablet, and mobile viewports.
---

# Eastway Playwright UI QA

Use this skill when testing, auditing, or fixing UI issues in `SonPham0510/eastway`.

## Setup

1. Install dependencies:
   ```bash
   npm ci
   ```
2. Verify TypeScript and production static export build:
   ```bash
   npx tsc --noEmit && npm run build
   ```

## Running Playwright UI Tests

Run the full Playwright suite across `desktop` (1440x900), `tablet` (768x1024), and `mobile` (390x844):

```bash
npm run test:e2e
```

To target an already-running preview or deployed URL:

```bash
BASE_URL=http://localhost:3000 npm run test:e2e
```

### Important Next.js 16 & Environment Notes

- Always use `http://localhost:<port>` rather than `http://127.0.0.1:<port>` with `next dev`. Next.js 16 blocks cross-origin `/_next/*` dev assets from `127.0.0.1`, which silently prevents React hydration.
- `playwright.config.ts` auto-detects system Chrome (`/home/ubuntu/.local/bin/google-chrome`, `/usr/bin/google-chrome`, `/usr/bin/chromium`) and supports `PLAYWRIGHT_CHROME_PATH` overrides so tests run without downloading bundled browsers.
- `app/globals.css` enables `scroll-behavior: smooth`. When checking lazy-loaded images in Playwright, use `scrollIntoView({ behavior: "instant" })` before asserting `img.complete && img.naturalWidth > 0`.

## UI QA Checklist

Verify on `/` and `/location` across 390px, 768px, and 1440px:

1. **Runtime health**: Zero `pageerror`, zero console errors, zero failed asset requests.
2. **Layout & overflow**: `document.documentElement.scrollWidth <= window.innerWidth` on every viewport; no colliding hub labels on mobile in `GlobalReach`.
3. **Images**: Every `<img>` loads (`naturalWidth > 0`) and above-the-fold LCP images use `priority`.
4. **Navigation & accessibility**:
   - Desktop `Location` dropdown opens on hover and keyboard focus, closes on `Escape`.
   - Mobile `#mobile-nav` is `hidden` when closed (no hidden tabbable links) and closes on `Escape`.
   - Active route sets `aria-current="page"` (e.g. `Location` on `/location`).
5. **Interactive flows**:
   - FAQ accordion expands/collapses cleanly with `aria-expanded`.
   - Quote form validates required fields, submits, resets inputs, announces status via `aria-live="polite"`, and clears confirmation on subsequent edits.
   - `/location` search bar filters location cards live and on submit, shows an empty state with reset action when nothing matches, and restores all cards on clear.
