# Visual Design Brief
**odena.dev | Version 1.0 | 10 December 2026**

## 1. Creative direction and precedence
Warm, understated and expressive: a personal developer portfolio with a quiet editorial character, rather than a generic tech template. The five discovery rounds and the owner's final mockup corrections are the design authority. The generated mockups were exploratory only: do not reproduce their cramped spacing, right-hand portrait, promotional badges, hero paragraph, generic slogans, flat individual-technology grid, incorrect project order or invented portrait. No further mockup approval is required to begin V1 development.

## 2. Identity and visual tokens
- Warm Cream `#F8F4EB`: primary canvas; Soft Beige `#E9DDCC`: secondary surfaces and decorative borders; Muted Pistachio `#D2DBBF`: supporting accents; Caramel `#B79775`: decorative accent and `.dev` wordmark extension; Earth Ink `#433B33`: primary text.
- Balanced, neutral-led distribution (illustratively 65% cream, 17% beige, 10% pistachio, 8% caramel; not literal ratios). Prefer neutral/transparent outlined cards with delicate shadows to filled colour blocks. Hybrid section backgrounds: mostly cream with one or two subtle neutral or pistachio-tinted areas, not a different saturated colour for every section.
- Space Grotesk for headings and wordmark (mostly 500–600; hero 600–700 only if needed); DM Sans for body, links, labels and buttons (400–600). Calm typography, not oversized heavy lettering.
- Wordmark: lowercase `odena` in Earth Ink, `.dev` in caramel. Use a darker caramel-derived accessible tone where the extension is functional small text. No separate logo mark required.
- Text must be easy to read: normal text contrast at least 4.5:1, large text at least 3:1; meaningful UI boundaries and focus indicators at least 3:1 against adjacent colours. Decorative caramel/pistachio are not default text colours. Suggested secondary text `#66594C`, functional accent `#795C40`, meaningful border `#947B60` (verify contrast against actual composite surface). Pale borders may remain purely decorative. Do not use opacity to make important content faint.
- Outlined glass primary and secondary CTAs: translucent neutral surface, restrained darker outline, ink label, animated arrow, clear hover/focus states. No solid, loud accent buttons.
- Very subtle paper grain, particularly the hero; keep background nearly flat and ensure texture does not affect readability. Combine rounded geometric layers with a few hand-drawn strokes, stars and organic accents. Decorations are sparse and noninteractive unless ornamental motion is appropriate; no repeated doodle on every heading.

## 3. Layout and responsive rhythm
Use a balanced, centered editorial container with generous whitespace; avoid squeezed, dense or dashboard-like composition. Implementation starting points (not fixed user requirements): max content width 1160–1240px, desktop gutters 48–72px where space allows, tablet 32px, mobile 20–24px; section vertical padding 88–120px desktop and 56–80px mobile; card padding 24–32px desktop and 20px mobile. Separate sections with space before resorting to rules or colour. Keep body lines around 55–70 characters. Headings may use selective hand-drawn editorial accents but remain clean. Mobile layouts stack naturally, with no horizontal overflow; all text remains legible at 200% zoom.

## 4. Page regions and components
### Header and navigation
Transparent header, wordmark on the left and navigation centered independently of the logo. The four anchor links are About, Projects, Experience, Connect. Desktop nav sits in a rounded translucent frosted-glass pill, with subtle glass hover/active transitions. Retain the clean spirit of the reviewed navbar, not extra mockup labels. Smart sticky: visible initially and on upward scroll, hides on downward scroll without layout shift; do not hide while focused or menu open. Mobile: a compact two-line/asymmetrical hamburger animates into a close icon and opens a floating glass menu. No bottom dock. Provide accessible focus, Escape dismissal and link-close behaviour.

### Hero
Desktop: large rounded-square portrait on the LEFT, greeting and name on the RIGHT, arranged horizontally with comfortable space. Actual photograph framed in a subtly tilted backing rectangle (paper-like layer), with restrained geometric and hand-drawn accents. Mobile: portrait first, then text, stacked and centered where appropriate. The name stays on one line where space permits; allow natural wrapping on narrow screens instead of shrinking to unreadable text.

Hero copy only: a simple greeting (no emoji), Odosa Enaruero, a rotating subheadline with Software Developer / Entrepreneur / Founder of Kentara, then two outlined CTAs: Let's Connect and Explore Projects. No descriptive paragraph, badge, pin, status label, location, mini skill chips or additional promotional slogan. The latest minimal-hero correction supersedes earlier suggestions to place social icons in the hero; retain social links in the footer. The primary CTA leads to Connect (LinkedIn is the first contact option), the second scrolls to Projects. Use a fluid fade/slide title animation rather than a flashy typewriter; ensure titles remain accessible and motion can be stopped or reduced.

### About Me
Short personal editorial story with a few supporting interest cards, not a generic developer pitch. Suggested starting copy: 'I'm Odosa, a Software Engineering student who enjoys building software and exploring the business behind it. Alongside developing projects, I'm growing Kentara Technologies and starting to document my technology and everyday life through vlogs.' Refine with the owner; avoid inventing personality traits or claiming established influence. Use three compact, outlined supporting cards (Software, Entrepreneurship, Tech & Life Vlogging), or a similar personal composition. No full separate Beyond Tech section.

### Selected Projects
Equal-weight, enclosed editorial cards with rounded corners and thin borders. Alternate the flat screenshot/poster and textual content left/right on desktop; on mobile use a consistent image-first stack. Avoid browser chrome, device frames, fake screenshots and a featured project hierarchy. Each card includes project name, purpose/category, concise description, actual technology stack, short contribution when useful, honest status and live/GitHub links if available. Use a calm textual status; planned/unfinished projects may have branded neutral placeholders and visibly unavailable actions. Keep details compact and readable; use no invented imagery or unauthorized client source links. Initial projects: Sakomoto, Darling Nice, Seiri, Lotu; order can be adjusted by owner without prominence changes.

### Entrepreneurship
A compact, subtly distinguished Kentara Technologies showcase with company logo if supplied, brief founder/company description and a small product area for Lotu (in development). Provide 'Explore Kentara' and product 'Learn more' links to confirmed official pages; if product URL is not supplied, omit or mark unavailable rather than invent a route. No large company sales page, service catalogue or duplicate project card.

### Technical Skills
A restrained, outlined, unequal-size bento grid grouped by capabilities: Frontend Development, Backend Development, Databases, Cloud, Development Tools & Workflows, and Marketing. Default cards show category title, concise descriptor and simple category icon, not every technology. On hover, keyboard focus or touch activation, reveal corresponding actual technology names with recognizable logos; preserve readable labels, accessible category identification, stable card dimensions and a clear way to dismiss on touch. Never require hover alone. Ensure every skill can be read by assistive technology and in a non-hover/no-motion fallback. Next.js is included in frontend. Do not add unconfirmed technologies to fill empty space.

### Experience & Leadership
Full-width horizontal cards with organization logo, role, organization name, concise contribution, dates if confirmed and external link only if meaningful. Initial entries: Kentara Founder & CEO and AWS student leadership (exact title pending). No timeline, internship or unapproved role. Stack logo and content appropriately on small screens.

### Education & Credentials
One combined section, with clear group labels for Education, Certifications, Achievements/Hackathons. Horizontal outlined cards use authorized institution/issuer logos, accurate title and optional dates, status and credential verification link. Earned credentials must be distinct from in-progress plans; no official earned badge for an exam not passed. Collective Labs Buildathon 1.0 can be listed without an external URL. No unverified awards, logos or dates.

### Connect & footer
Warm, concise closing invitation, LinkedIn first, followed by GitHub, Instagram, professional email and Kentara website. Use accessible icons plus discernible names, and verified destinations only. No contact form, heavy footer or job-seeking language. Brand/copyright line may be subtle. Keep vlogging discoverable through Instagram rather than another section.

## 5. Motion and interaction
Use subtle card elevation (roughly 2–4px), soft shadow, restrained portrait-layer movement, frosted-glass navigation hover, link-arrow movement, smooth anchor scrolling and short fade/slide viewport reveals with light stagger. Suggested durations: 150–300ms for hover/menu, 350–550ms for reveals, 2.5–3.5 seconds per rotating title. Avoid scroll-jacking, custom cursors, parallax and exaggerated animation. Ensure all content is visible if JavaScript is unavailable; honour `prefers-reduced-motion`, provide pause/stop for continuous rotation and do not repeatedly announce each title to screen readers. Core content must not depend on animation completion.

## 6. Visual acceptance checklist
- Large breathing room, balanced composition, and portrait on left at desktop widths; minimal hero with exactly two CTAs and no paragraph/badges.
- Nine regions in the approved order; projects alternate inside outlined cards; skills are categorized bento cards, not a logo grid at rest.
- Palette, fonts and coloured extension match the approved identity; no dense filled colour blocks; contrast checked on real backgrounds.
- Mobile menu, smart sticky nav and hover/touch/keyboard skill reveal work without hiding content or trapping focus.
- Real or explicitly marked placeholder imagery, accurate content/status, no artificial portrait, no generic mockup filler presented as final.


## V1.1 approved refinements — 10 December 2026

Preserve the V1 composition and interactions. Balance caramel with muted pistachio in portrait backing, selected outlines/hover states, localized low-opacity ambient gradients and a faint toolkit grid. These localized treatments supersede the earlier blanket gradient restriction. Approximately five subtle portrait accents are approved. Use supplied portrait and brand panels without presenting logos as screenshots. Remove visitor-facing administrative placeholders, omit unavailable links/stacks/dates, and preserve legitimate In development and In progress statuses. Social destinations use recognizable icons with consistent sizing.

The complete latest owner request is preserved in [04-v1.1-refinement.md](04-v1.1-refinement.md) and supersedes conflicting V1.0 requirements above.


## V1.2 approved visual refinements

The latest owner request is preserved in [05-v1.2-visual-refinements.md](05-v1.2-visual-refinements.md). Keep all approved content, interaction behavior and SEO. Give caramel and pistachio equal accent importance using accessible olive #59694D, alternating category accents, green links/focus, pale About/education surfaces and soft beige Kentara. Use full-width section surfaces with the same inner content alignment, consistently subtle grain and noninteractive decorations clipped to section boundaries.

Project cards retain alternating editorial order but target roughly 30–35% less desktop height, using 220px contained transparent artwork and content-driven sizing; mobile artwork uses 150px. Do not reduce body text to force height. Supplied replacement artwork is used on transparent surfaces, with a subtle edge shadow for Sakamoto's white lettering rather than a dark filled panel.

Use the same existing official AWS organization SVG in both AWS certification cards, preserving earned/in-progress status and Credly destination. Use the supplied Collective Labs and Lotu product logos. Wide institutional/achievement artwork receives a proportionate wider logo slot rather than squeezing into a 40px square. Missing optional images remain silent neutral fallbacks.

Footer diagnosis: computed V1.1 bounds showed education ending exactly where footer began, with no footer pseudo-element or negative margin overflow. The perceived spill came from 104px of colored footer top padding next to an untinted education section. V1.2 gives education a distinct contained tint, an explicit footer boundary and 72px desktop / 56px mobile footer top padding. Footer/decorative paint is isolated and clipped.
