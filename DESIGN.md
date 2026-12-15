# Sky Tech Helicopters — Design system

## Direction

Beyond Flight: an uninterrupted journey from the passenger window to the expertise behind every flight. Written Storyboard V2 remains the cinematic authority. ART_DIRECTION.md, STORYBOARD.md and FRAME_AUDIT.md retain the detailed visual constraints and known footage defects.

## Typography

Space Grotesk: display headings, navigation brand, technical model names and monumental footer wordmark. Weight 500 for headings, 700 for brand. Inter: paragraphs, form labels, navigation and technical captions. Both variable fonts self-hosted through next/font; Latin includes Spanish accents. Display tracking is slightly tight, small editorial labels widely spaced. Avoid serif emphasis and excessive all-caps body text.

## Palette

Midnight #081727; deep navy #163B60; electric #1678DD; titanium #D7E1EB; cloud white #F7F9FC. Light editorial services, titanium company section, midnight contact and darker footer. Focus accents remain visible in both themes.

## Components

- React Bits Pro Navigation 17 on desktop and React Bits Pro StaggeredMenu on mobile: licensed components adapted in components/blocks/navigation-17.tsx and components/blocks/StaggeredMenu.tsx. Desktop remains transparent at the opening and becomes a solid rounded bar after scrolling; the mobile menu uses layered navy panels, staggered GSAP entrances, a persistent contact CTA and native hash anchors. Escape closes the menu and restores focus; links become inert while closed. The menu is not a modal and does not trap focus.
- React Bits Pro Footer 1: adapted in components/blocks/footer-1.tsx. Sitemap/contact/location columns and large live-text SKY TECH wordmark replace stock brand artwork. No placeholder links, newsletter or invented social accounts.
- CompanyEditorial: AW109 variants, engine expertise and operating base, with contextual inquiry link.
- CinematicJourney: existing GSAP scroll sequence, unchanged in this refinement.
- RequestCallForm: existing server delivery endpoint; production requires CONTACT_WEBHOOK_URL. Never claim delivery when unconfigured.

## Motion

GSAP owns the cinematic sequence; Lenis smooths wheel and touch navigation and synchronizes ScrollTrigger. Motion owns only licensed navigation layout/indicator and mobile disclosure. The hero CTA and footer return use a distance-based eased Lenis scroll; reduced motion makes them immediate. Navigation remains anchor-based. No forced snapping or unrelated decorative effects.

## Verified content sources (reviewed 2026-12-06)

- https://skytechhelicopters.com/mantenimiento — Leonardo class 2 helicopter maintenance; Pratt & Whitney class 3 engine maintenance; technical/operational support.
- https://skytechhelicopters.com/aeronaves — AW109 Echo, Grand, GrandNew specialization; administrative support for other models.
- https://skytechhelicopters.com/gestoria-helipuertos — construction/operation permits; trajectory studies; safety/rescue manuals; physical/documentary inspections.
- https://skytechhelicopters.com/acerca-de-nosotros — PW206C/PW207C experience; Helicopters Valley, Bosque Real, Huixquilucan base; services at aircraft base.
- https://skytechhelicopters.com/ — telephone and email.
  No customer logos, certification badges or broad safety guarantees added.

## Responsive and accessibility

Desktop: complete navigation and four-column footer. Tablet/mobile: disclosure navigation, contact action always visible, two-column footer and single-column company content. Touch targets at least 44px for primary controls. Semantic sections, native links, accessible labels, visible focus and reduced-motion support.

## Outstanding production requirements

Original cinema reconstruction limitations remain in QUALITY_CHECKLIST.md. Approved visual storyboard and real facility references remain missing. Configure and verify contact delivery before launch. Business-approved full privacy policy remains outstanding; do not link to a nonexistent policy.

## UX refinement — 2026-12-06

The services and company story now use staggered editorial grids inspired by the Jesko Jets information hierarchy: strong section lead, short explanatory copy, distinct service rows, model and engine details, and contact actions. Added a regional operations locator after the cinematic journey using React Bits Pro Signal Map coordinates, with a text address and Google Maps link. The source map remains a world projection with a zoomed regional crop, so the callout explicitly says illustrative and tells visitors to verify the address before travel; it is not a cadastral map or evidence of a specific entrance.
The hero CTA now eases through the complete cinematic sequence to services, and the footer return eases back to the opening. Both use a distance-based Lenis duration, an in-out cubic curve, reduced-motion support, and interruptible scrolling. Typography spacing and body font now consistently use Space Grotesk/Inter.

## Regional map update — 2026-12-06

The initial world projection has been replaced by an enlarged, local SVG map of Estado de México and seven neighboring states. Estado de México receives the electric-blue highlight; a restrained marker identifies the approximate Bosque Real area. Map occupies the large visual column while the company address and Maps link sit beside it. Geometry source: INEGI-geojson 2025 repository, AGEE state data: https://github.com/MacWilliXD/INEGI-geojson . Shape is simplified for display. This regional locator is illustrative; marker is approximate and not a surveyed facility coordinate.
Map presentation uses the licensed React Bits Pro Signal Map canvas as a quiet animated geographic base, underlaid by the localized INEGI state-boundary SVG for precise Estado de México emphasis. The base point is approximate. Footer responsive columns now collapse to a readable single column on narrow mobile widths, and the oversized wordmark scales to the available width without clipping.
