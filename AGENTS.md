# AGENTS.md — odena.dev

## Project and authority
- Personal professional brand portfolio for Odosa Enaruero. Public wordmark `odena.dev`; expected real domain `byodena.dev` (verify before setting canonical URL/deploying).
- Read `docs/01-product-brief.md`, `docs/02-visual-design-brief.md`, and `docs/03-technical-design-document.md` before making changes. If only PDF counterparts are present, extract/read them; Markdown is preferred. The latest explicit owner corrections and approved documents override exploratory mockups. Do not treat generated mockups as exact specifications.
- Work only on the requested phase. Preserve existing user files and do not overwrite supplied documentation. Report conflicts, missing assets and assumptions. Do not commit, push, publish, configure DNS or change external services unless explicitly requested.

## Stack and organization
- HTML5, CSS3, vanilla JavaScript, native CSS motion and Intersection Observer; static Vercel deployment. No frameworks, backend, database, CMS, analytics, forms, AOS or package/build dependencies unless the owner explicitly changes scope.
- Keep `index.html`, `css/main.css`, `css/components.css`, `css/animations.css`, `js/data.js`, `js/main.js`, `js/animations.js` organized by responsibility. Use readable code, meaningful names, CSS tokens, semantic markup and minimal comments for non-obvious logic.
- Put mutable content in `js/data.js`; safe DOM rendering, no invented content. Keep a meaningful static/no-JS fallback. Validate missing data and handle unavailable links gracefully.

## Non-negotiable visual requirements
- Minimalist, spacious, warm, understated. Balanced width; generous section spacing; primarily cream canvas and outlined neutral cards. No dense layouts, generic AI portfolio slogans, unnecessary badges, excessive doodles, gradients or bright filled blocks.
- Palette: #F8F4EB, #E9DDCC, #D2DBBF, #B79775, #433B33. Caramel (not terracotta). Space Grotesk headings, DM Sans body. Caramel extension in lowercase wordmark; use contrast-safe functional shades. Outlined glass CTAs, faint paper grain, selective geometry/hand-drawn accents.
- Transparent header, independently centered frosted-glass nav with About, Projects, Experience, Connect. Smart sticky (hide down/show up); mobile two-line hamburger with glass panel. Avoid hidden focused controls.
- Hero: portrait LEFT on desktop, rounded-square layered frame, name RIGHT on one line where space permits; greeting, rotating Software Developer / Entrepreneur / Founder of Kentara titles, exactly two outlined CTAs (Let's Connect, Explore Projects). No paragraph, badges, pins, emoji, location or extra hero metadata. Mobile stacks portrait before introduction.
- Page order: Header, Hero, About, Projects, Entrepreneurship, Technical Skills, Experience & Leadership, Education & Credentials, Connect/Footer. About includes personal story and vlogging; footer houses socials with LinkedIn first. No separate Beyond Tech section.
- Projects: equal-weight, alternating enclosed editorial cards with flat screenshots, purpose-based labels and honest status. No device/browser mockups. Kentara showcase compact; Lotu clearly in development until verified otherwise.
- Toolkit: outlined category bento cards (frontend, backend, databases, cloud, tools, marketing), default category view, actual tech names and logos revealed on hover, keyboard and touch. Do not substitute a flat logo grid or fabricate skill claims. Experience and credential cards horizontal and full width.

## Accuracy and accessibility
- Never invent portraits, project screenshots, certifications, achievement results, dates, job titles, URLs, client outcomes, marketing tools or personal contact information. Use an honest marked placeholder/omit unknown field. In-progress exams are not earned credentials. No unauthorized client code or assets. Public repository: no secrets/private records. Respect image/icon/font licenses.
- Target WCAG 2.2 AA: 4.5:1 normal text, 3:1 large text and meaningful controls/focus. Use keyboard/touch equivalents, focus indicators, descriptive links, alt text, semantic landmarks and reduced-motion support. Title animation can be paused; no animation hides content indefinitely; no incessant screen-reader announcements. External web links open new tabs with noopener noreferrer; email behaves normally.
- Use local optimized assets, avoid unnecessary dependencies and make the site meaningful without JavaScript. Run actual checks where tools allow; never claim a test passed without running it. See technical document for acceptance cases.

## Final reporting
- Update README during full implementation with purpose, stack, folder map, local preview, content edits, assets, deployment and outstanding items. No fictitious screenshots or test claims.
- Summarize changed files, checks actually run and results, known limitations, remaining owner-supplied assets/content, and next manual steps. Do not make unrelated changes.
