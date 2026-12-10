# Technical Design Document
**odena.dev | Version 1.0 | 10 December 2026**

## 1. Architecture and constraints
A static, responsive, single-page portfolio using semantic HTML5, CSS3 and vanilla JavaScript, deployed to Vercel from a public GitHub repository. No React/Next.js runtime, backend, database, CMS, authentication, contact form, analytics, AOS, bundler or mandatory package installation. Next.js is a showcased skill, not the site's implementation stack. Use native CSS transitions and Intersection Observer; keep the code approachable for the owner. V1 development consists of scaffolding followed by one full implementation pass with integrated testing.

## 2. Repository structure
```
odena-portfolio/
  index.html
  css/
    main.css
    components.css
    animations.css
  js/
    data.js
    main.js
    animations.js
  assets/
    images/
      portrait/
      projects/
      credentials/
      organizations/
    icons/
      technologies/
    fonts/
  docs/
    01-product-brief.md
    02-visual-design-brief.md
    03-technical-design-document.md
  AGENTS.md
  README.md
  favicon.svg
  robots.txt
  sitemap.xml
  .gitignore
```
The existing supplied Markdown documents and AGENTS.md must be preserved; PDF copies may be kept locally for reading but are not necessary in the public repository. Use `.gitkeep` only for empty asset folders that need Git tracking. Do not add unrelated dependencies or create a backend directory.

## 3. Responsibilities and content model
- `index.html`: semantic landmarks, headings, navigation, hero, About, Connect, metadata and section containers. Keep meaningful introductory content accessible even without JavaScript.
- `main.css`: variables, typography, reset, shared layout, responsive breakpoints, contrast-safe tokens, focus styles and baseline accessibility.
- `components.css`: header/menu, portrait, project cards, company showcase, bento skill cards, experience/credential cards and footer.
- `animations.css`: reveal/hover/rotation transitions, motion-reduction rules; do not hide content by default before JavaScript initializes.
- `data.js`: one documented source for mutable profile/links, projects, skill groups, organizations, education, credentials and achievements. Use readable JavaScript objects; prefer ES modules served through a local HTTP server. `main.js` validates data and renders dynamic content with DOM methods/textContent rather than interpolating untrusted HTML. `animations.js` handles native reveal and title motion, including reduced-motion changes and pause control.

Suggested content model: `profile` (displayName, roles, about, portrait, links); `projects[]` (id, name, purpose, description, contribution, status, technologies[], image, imageAlt, liveUrl, repositoryUrl); `skillGroups[]` (id, title, description, icon, technologies[] with name/logo/alt as appropriate); `experience[]` (organization, role, description, start/end, logo, url); `education[]`, `credentials[]`, `achievements[]` (title, issuer, description, status, date, logo, verificationUrl); `company` (name, summary, url, product entries). Use `null`/empty values for missing fields; render absent links as omitted or a clearly disabled label, not `href="#"`. Include explicit status values such as `live`, `in-development`, `planned`, `earned`, `in-progress` as relevant. Do not infer status from a date.

Initial content: known project names, links and role details from the product brief. Candidate technology inventory: HTML, CSS, JavaScript, React, Next.js; Node.js, Express, REST APIs; PostgreSQL, MongoDB; AWS; Git, GitHub, VS Code; marketing tools pending confirmation. Verify each before publishing. Keep technologies recognizable with locally stored authorized logos (text fallback if an asset is missing). No invented profile picture or project screenshot. Use a neutral clearly labeled portrait placeholder until supplied. For no-JS visitors, retain semantic core profile/contact content and a useful static project/skills summary or a clearly explained fallback; avoid empty blank regions. Keep any fallback synchronized with data updates and explain the maintenance approach in README.

## 4. Interaction logic
Desktop anchor navigation uses stable section IDs (`about`, `projects`, `experience`, `connect`). Use a passive scroll listener with requestAnimationFrame or equivalent throttling for smart sticky behaviour; use a direction threshold to avoid flicker. Header must never hide while focused or while mobile menu is expanded. Prevent anchor targets from being obscured with scroll margins. Menu toggle has accessible name, aria-expanded, aria-controls and Escape close; close on selection and return focus when appropriate. Hidden menu items must not be keyboard focusable. Skills reveal on hover/focus for desktop and tap for touch (button semantics, expanded state, readable accessible content); allow dismiss and ensure no clipping. Continuous title rotation offers pause/stop and a non-animated reduced-motion presentation; assistive technology receives stable role text, not incessant announcements. Initialize viewport reveals with Intersection Observer only where supported; otherwise display immediately. No hover-only content or scroll-jacking.

## 5. Accessibility, performance and security
Target WCAG 2.2 AA: verify text and UI contrast, visible focus, meaningful alt text, logical heading order, a skip link, keyboard navigation, clear link purpose, accessible button names/states, minimum usable target size (aim 44px), zoom/reflow and reduced motion. Meaningful technology logos have adjacent text, with empty alt where redundant. Decorative elements are hidden from assistive technology. Native links remain usable without JS. External URLs are verified, use `target="_blank" rel="noopener noreferrer"` for external web links; email uses `mailto:` normally; no fake links. Sanitize or validate dynamic URLs and use no secrets or private data in the public repository.

Optimize photographs/screenshots (WebP/AVIF where practical; fallback as needed), set image dimensions/aspect ratio, lazy-load below-fold assets, and prioritize the real hero portrait. Prefer self-hosted properly licensed Space Grotesk and DM Sans with `font-display: swap`; system fallback if unavailable. Store icons locally where licensing permits; document attribution. No runtime reliance on external icon CDNs or animation services. Texture should be lightweight. Avoid layout shifts and unused assets. Aim for Lighthouse accessibility and performance scores of 90+ on representative mobile runs as a diagnostic target, not a guarantee or substitute for manual testing.

## 6. Deployment and SEO
Local preview: from repository root run `python3 -m http.server 8000` and open `http://localhost:8000` (or any simple static HTTP server). Vercel: import the public GitHub repository as a static/Other project, no framework build command, root as output directory when needed. Connect `byodena.dev` after confirming ownership, follow Vercel-provided DNS records, verify HTTPS and redirects. The wordmark is `odena.dev`, not the presumed DNS destination. Canonical URL, sitemap, Open Graph URL and metadata must use the confirmed real host, not the wordmark. Use descriptive title, meta description, social preview asset if available, favicon and robots/sitemap. Avoid claiming DNS or deployment verification before actual checks. Do not expose private information or commit credentials; no deployment is performed without owner's instruction.

## 7. Implementation and verification
Phase 1 (scaffold only): preserve supplied docs and AGENTS.md, initialize folder structure and minimal empty/stub files, no UI, no backend or package setup; summarize changes and missing assets. Phase 2 (full frontend): read all specifications, implement every approved section and responsive interaction, populate verified content/placeholders, update README and run checks before handoff. No separate skeleton, backend foundation or vertical-slice phases.

Acceptance checks: preview at 320, 375, 768, 1024 and 1440px; inspect page for spacing, approved section order, correct portrait side, no overflow or unreadable text; exercise keyboard navigation, anchor links, scroll direction header, mobile menu (including Escape and focus), title rotation/pause/reduced motion, skill hover/tap/focus and external links. Confirm project placeholders are clearly marked, no unverified credentials or claims, no broken images/console errors, dynamic rendering is correct and site remains meaningful without JS. Verify contrast and perform Lighthouse/axe if available; report any unrun checks honestly. README must describe project purpose, stack, structure, local preview, data updates, asset placement, accessibility decisions, deployment instructions and known missing content; add a real preview only once available. Do not commit or push unless explicitly asked.


## V1.1 approved refinements — 10 December 2026

Keep the existing stack and modular structure. Consume company.logo in the showcase and reuse it in experience. Preserve supplied originals and optimize raster derivatives. Synchronize static HTML with the confirmed data and six-category toolkit. Missing optional assets recover silently to neutral artwork or omission. The supplied AWS community HTTP link is supported along with HTTPS and mailto. Canonical, Open Graph, Twitter, robots and sitemap use https://byodena.dev/. Sharing artwork uses the real portrait, approved palette and local fonts. No deployment or external-service mutation is authorized.

The complete latest owner request is preserved in [04-v1.1-refinement.md](04-v1.1-refinement.md) and supersedes conflicting V1.0 requirements above.
