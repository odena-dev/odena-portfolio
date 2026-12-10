# odena.dev

Odosa Enaruero's personal portfolio: full-stack development, entrepreneurship and
the journey of building Kentara Technologies. **V1.2** preserves the approved
single-page composition while refining accent balance, section surfaces, project proportions and logo visibility.

Production URL: **https://byodena.dev/**. The displayed brand remains **odena.dev**.
This iteration does not deploy the repository or change external services.

![Current V1.2 desktop preview](docs/preview-desktop.png)

## Stack and features

HTML5, CSS3 and vanilla JavaScript ES modules. No package installation, build step,
framework, backend, database, analytics or contact form.

- Warm cream canvas, restrained pistachio/caramel accents, local fonts and subtle grain.
- Smart sticky glass navigation, keyboard-accessible mobile menu and anchor focus.
- Real portrait, five ornamental accents and pausable full-stack title animation.
- Four alternating project cards using authorized brand artwork, accurate development
  statuses and documented **planned stacks**. Only Sakamoto has project links.
- Compact Kentara/Lotu showcase and six interactive toolkit categories.
- Confirmed experience/education dates, verified Cloud Practitioner credential,
  clearly in-progress exams and accurate Buildathon participation.
- Five consistent contact links, synchronized static HTML and production SEO.

## Structure

```text
index.html                Semantic content, static fallback, metadata
css/main.css              Fonts, tokens, layout and accessibility
css/components.css        Components, responsive layout and localized accents
css/animations.css        Existing motion and reduced-motion rules
js/data.js                Owner-confirmed mutable content
js/main.js                Safe rendering, navigation and toolkit interactions
js/animations.js          Titles and viewport reveals
assets/images/            Portrait, project brands, organizations, credentials, sharing image
assets/icons/             Local technology/social icons and licenses
assets/fonts/             Local fonts and SIL licenses
docs/                     Foundational briefs, V1.1 owner specification, current preview
favicon.svg               Brand favicon
robots.txt, sitemap.xml   Production crawler metadata
```

AGENTS.md is preserved. Original foundational text remains, with appended approved
V1.1 notes. The full latest request is preserved in `docs/04-v1.1-refinement.md`.

## Local preview

```sh
python3 -m http.server 8000
```

Open http://localhost:8000 and stop with Ctrl+C. Use another port if occupied.
Serve through HTTP: ES modules do not reliably load from a `file:` URL.

## Content and assets

Edit `js/data.js` for profile, contacts, project details, toolkit, company,
experience, education, credentials and achievements. **Update the corresponding
static content in `index.html` too**, then verify with JavaScript disabled. No
runtime dependency or mandatory generator is needed.

Project stacks describe selected technical direction rather than verified completed
implementation. Lotu's stack is intentionally omitted. Keep missing optional fields
`null` or empty; unavailable links and stacks are omitted silently. Use explicit
statuses, never infer completion from dates or a working URL.

Original owner images are preserved. Runtime portrait and selected rasters have
optimized WebP derivatives. Image paths are relative to the repository root;
provide accurate alt text. Project `imageKind: 'brand'` uses a contained brand panel;
when adding an actual flat screenshot, remove that flag and use descriptive alt text.
Company logo data is consumed by both the showcase and experience record.

Fonts, authentic issuer/technology artwork and original generic icons are stored
locally. Sources and rights are recorded in [assets/ATTRIBUTION.md](assets/ATTRIBUTION.md).
Do not substitute an earned badge for an in-progress exam.

## Accessibility

Semantic landmarks, skip link, visible focus, readable contrast and approximately
44px controls target WCAG 2.2 AA. Mobile navigation closes with Escape, outside
selection or a destination; collapsed links are outside the tab order. Toolkit
controls support hover, focus, Enter/Space, Escape and touch toggles. Reduced motion
stops title cycling and reveals toolkit details. No-JavaScript visitors retain
meaningful content and visible navigation. External web links open new tabs with
`noopener noreferrer`; email uses `mailto:`.

## Verification performed

Local Chrome/Playwright checks used existing external test tooling; no project
dependencies were installed:

- Responsive layouts and axe A/AA checks at 320, 375, 768, 1024 and 1440px: no
  horizontal overflow, failed normal asset requests, uncaught errors or reported
  accessibility violations. Default/expanded controls also passed axe at 375/1440px.
- Title cycling/pause/resume, live reduced motion, sticky header/focus protection,
  mobile menu, keyboard/touch toolkit, anchor clearance, doubled text/reflow,
  JavaScript-disabled layouts and missing Intersection Observer passed.
- Confirmed content, social URLs, project link policy, static/rendered parity,
  credential status, local assets, metadata, syntax and XML/SVG integrity checked.
- V1.1 public-destination checks returned HTTP 200 after redirects except LinkedIn (999,
  automated-access restriction). V1.2 rechecked Credly successfully (HTTP 200). Manual
  LinkedIn profile verification remains.
- The current desktop/mobile page and original sharing artwork were visually inspected.

Lighthouse, native zoom, manual screen-reader testing, Safari/Firefox and physical
mobile devices were not tested. Automated checks are not accessibility certification.

## Vercel deployment

Import as **Other / static**, no install or build command, serving the repository
root (`.`). No environment variables are required. Canonical, Open Graph,
Twitter/X card, robots and sitemap are configured for `https://byodena.dev/`.
The local sharing PNG references the real portrait and approved typography/palette;
no unearned credentials are included in metadata.

After explicit deployment authorization, verify the uploaded assets, HTTPS, domain
redirects, crawler metadata and social preview in production. No commit, push,
deployment or DNS changes were performed in this iteration.

## V1.2 refinements and remaining review

Pistachio/olive accents now balance caramel across section tints, icons, borders, focus
and hover states. Section grain is consistent and decorations are clipped and
noninteractive. Project artwork is transparent and contained on neutral surfaces;
compact desktop cards retain all content and links. At 1440px, measured card heights
changed from 446/414/446/414px to 304/290/290/290px (approximately 30–35% shorter). The two AWS certifications use
the same organization logo, while Nile and Collective Labs use wider logo slots.
The supplied Lotu logo appears in its product card. Footer top padding is reduced
and its background has an explicit boundary next to the tinted education section.

The full current visual request is in `docs/05-v1.2-visual-refinements.md`; the visual
brief records approved refinements without deleting earlier documentation.

All requested V1.2 logos/replacement artwork are supplied and integrated. Optional
future application screenshots may use `assets/images/projects/sakamoto.webp`,
`darling-nice.webp`, `seiri.webp` and `lotu-screenshot.webp` in that directory.
Current artwork is branding, not screenshots. Student Builder Group-specific artwork
is optional at `assets/images/organizations/aws-sbg.svg`; authentic AWS artwork is
already used. Keep actual image paths in data aligned with files supplied by the owner.

Perform personal review and remaining real-device/browser checks before release.
The current desktop preview is an inspected local capture. No commit, push or
deployment was performed.
