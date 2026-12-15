# Rounds

## Round 01 — Hero font and color correction
Feedback first: user requests a changed font, white type, and no shadows. Scope is hero only.
Planned changes: replace Barlow Condensed hero face with Sora; return title, kicker, copy, CTA to white; remove all hero text shadows. Use a light image tint only if required for white text legibility, never shadow text.
Reference stills: existing cabin keyframe used in the local page.
Measured metrics: not measured.
Critic scores: self-scored, no fresh-context reviewer used.
Next: inspect resulting desktop and mobile screenshots; correct any fit/contrast issue.

### Result — round 01
Changed hero face from Barlow Condensed to Sora (bold geometric sans). Restored white kicker, headline, supporting copy and CTA. Removed hero text shadows; lightly deepened the image shade for white type readability. Kept cabin/window framing and existing copy.
Still captures: `cook/stills/r01/desktop.png` (1440×900), `cook/stills/r01/mobile.png` (390×844). Both visually inspected. The complete copy stays inside the cabin window at both sizes.
Composition: 8/10 self-score. Typography: 8/10 self-score. Contrast: 7/10 self-score because white type crosses bright cloud highlights. Shadows: 10/10 (none visible). Independent critic: not run. Color contrast: not measured. TypeScript and ESLint pass.
Next: the user redirected the hero composition to the Jesko Jets reference; addressed in round 02.

## Round 02 — Asymmetric editorial composition
Feedback first: “nice ahora la composicion me gustaria que fuera como esta https://jeskojets.com/ su hero page”.
Reference observations: a full-bleed cabin window anchors the center; oversized editorial phrases occupy opposing corners; supporting copy sits low on the left and a fine horizontal CTA rule sits low on the right. Adapted this arrangement to Sky Tech's existing cabin and Spanish copy.
Changes: split the H1 into two visually independent lines, set “La confianza” upper left and “nos eleva.” lower right, moved the service summary lower left and the specialty CTA lower right. Added responsive width handling for tablet. Kept Sora, white text, and zero text shadows; no source footage changed.
Stills: `cook/stills/r02/desktop.png` (1440×900), `cook/stills/r02/tablet.png` (768×1024), and `cook/stills/r02/mobile.png` (390×844). All three were visually inspected in a browser.
Scores: composition 8.5/10 (self-score); type hierarchy 8/10 (self-score); contrast 7.5/10 (self-score, white letters cross brighter sky in places). Independent critic: not run. Color contrast: not measured. Desktop, tablet, and mobile fit their viewports in inspected captures.

## Round 03 — Centered brand and continuous navigation
Feedback first: “la frase siento que tiene que ser de dos renglones la de arriba y la de abajo y en medio podemos colcoar sky tech”; “ahora el navbar quiero que sea transpararente para que no interrupa la inmersion y ya cambie de color a azul cuando ya no esta en el story telling del helicoptero”; “agrega helicopters abajo de sky tech ... [y] conoce nuestra especializacion lo lleve por todo el recorrido ... y ... volver a volar ... smooth ... en un sub agente”.
Changes: split each half of the hero line into two stacked lines and centered the SKY TECH / HELICOPTERS lockup between them. The navigation stays transparent through the entire helicopter story and switches to the approved deep blue once the story ends. The hero CTA now scrolls through the full cinematic sequence to services with a 10–14 second `power2.inOut` ease; the footer return travels to the top at a distance-based duration. Both respect reduced motion and user interruption, and restore native scroll behavior after the tween.
Stills: `cook/stills/r03/desktop.png` (1440×900), `cook/stills/r03/tablet.png` (768×1024), `cook/stills/r03/mobile.png` (390×844), and `cook/stills/r03/after-story.png` (1440×900). All were visually inspected.
Browser checks: CTA traveled from scroll 0 to `#servicios` (target top 0, hash set) in about 14 seconds; footer return reached scroll 0 and set `#experiencia`; reduced-motion mode jumped directly to the service target; an injected user scroll interrupted the tween; root `scroll-behavior` returned to `smooth`; navbar state was transparent at start and mid-story, then blue after the story. `npm run typecheck`, `npm run lint`, and `git diff --check` pass.


## Round 04 — Joby opening-motion calibration
Feedback first: “no no quedo como la referencia, asegurate de usar las skills.” Reanimate was used to inspect and compare the Joby opening sequence; Cook and Design Taste informed the iteration.
Reference setup: Joby hero and Sky Tech hero captured at 1440×900, 25 fps, 8 seconds, and 10,800 px of virtual scroll.
Changes: increased the first cabin chapter hold from 3 to 4 timeline units while keeping the full journey at twelve viewport heights; tuned the panel descent to a 2.5-power ease over 1.36 units; held the white split headline and centered SKY TECH / HELICOPTERS lockup together before they dissolve; kept the story navigation transparent and made its post-story bar deep blue; moved mobile support copy below the sill; gave the CTA and footer return explicit eased Lenis durations and prevented the global anchor handler from replacing their travel; kept reduced motion on the static first chapter.
Playwright validation: desktop 1440×900, tablet 768×1024, and mobile 390×844 captures inspected. Checked no horizontal overflow, reverse scroll restoration, navigation color at story and post-story positions, eased CTA travel to `#servicios`, footer return to `#experiencia`, and reduced-motion static state. Artifacts: `output/playwright/hero-blue-start-final.png`, `hero-desktop-final.png`, `hero-tablet-final.png`, and `hero-mobile-final.png`.
Reanimate measurement: mean pixel mismatch 79.81% (fails the 5% pixel threshold); panel y-offset differences were 13 px at 182 px scroll, 25 px at 452 px, and 3 px at 734 px. Activity peak was 0.24 s later; activity began 0.16 s earlier and ended 0.08 s earlier. The pixel mismatch chiefly reflects different Sky Tech imagery and Spanish copy versus Joby's passenger-at-sunset art; this pass calibrates motion and panel path, not a 99.9% visual clone.
Cook critique: retained the requested centered brand lockup despite its competition with the navbar, and lowered mobile supporting copy after noting the sill overlap. No new footage was fabricated.
Remaining: approved equivalent source photography would be required to reduce the visual-asset mismatch; the wider chapter-by-chapter cinematic audit remains separate from this focused hero pass.

## Round 05 — Roll back to the approved hero composition
Feedback first: “haz rollback de como estaba la hero section ... [solo quería] que al final Bienvenido a Sky Tech, se quede los bordes redondados, y el titulo Confianza que eleva ... arriba y conforme se hace scroll se va haciendo grande.” The user then clarified not to move the rest of the hero composition.
Changes: restored the preceding split headline, centered Sky Tech lockup, low service copy, and lower-right CTA. Kept only the requested motion refinements: the headline scales from 0.6 to 1.08 through the opening scene; at the welcome chapter the media frame rounds all four corners to 100px on desktop or 56px on mobile. The exposed surround uses the brand electric blue.
Playwright: desktop 1440×900 and mobile 390×844. Verified title scale changes across scroll, welcome copy is visible at journey end, all four corners compute to 100px desktop and 56px mobile, and mobile has no horizontal overflow. Captures: `output/playwright/hero-title-growing-500.png`, `hero-title-growing-950.png`, `welcome-rounded-final.png`, and `welcome-rounded-mobile.png`.

## Round 06 — Full-bleed opening state
Feedback first: “el principio ahora esta roto empieza en un fondo azul? y aparecen los borders redondeados desde el principio eso lo que no quiero”.
Changes: the cabin now starts at y=0 as a square, full-viewport image; removed the initial panel drop that exposed the blue surround. The headline is visible at its small scale on the opening frame and continues growing with scroll. Rounded corners remain exclusive to the final welcome chapter.
Playwright: desktop 1440×900 and mobile 390×844. At scroll 0, image bounds matched the viewport, media y=0, corner radius=0, title was visible at scale 0.6, and horizontal overflow was false. At the end, welcome copy was visible and corner radius was 100px desktop / 56px mobile. Captures: `output/playwright/hero-start-fullbleed.png`, `output/playwright/hero-start-mobile.png`, `output/playwright/welcome-rounded-final.png`, and `output/playwright/welcome-rounded-mobile.png`.

## Round 07 — Static cabin with looping clouds
Feedback first: “ahora el hero porque no es estatico como era antes? tambien quitaste que se reprodujera en loop las nubes y quita ese efecto en el hero, porque no esta como estaba!!”
Changes: removed the scroll scaling from the headline. Restored the prepared `clouds-v2.mp4` layer: the cabin remains still while the clouds loop at rest. During the opening-to-sky handoff, the loop crossfades to the curated scroll-controlled frame sequence. The full-bleed square opening and rounded welcome ending remain.
Playwright: at desktop scroll 0, `video.paused=false`, `video.loop=true`, currentTime advanced, canvas opacity=0, headline transform=`none`, media y=0 and radius=0. At scroll 1900, video/canvas crossfade had begun; at the welcome scene radius=100px. The reduced-motion path pauses video and shows the static frame. Capture: `output/playwright/hero-static-loop.png` and `output/playwright/welcome-rounded-final.png`.

## Round 08 — Restore the cabin-to-sky frame bridge
Feedback first: “ahora quitaste los frames que conectan el hero con la seccion de volar es solo el principio”.
Change: moved the cloud-video-to-canvas crossfade from the end of the cabin chapter to the start of scroll. That reveals the curated frame sequence from frame 1 and lets it advance through frames 1–20 before “Volar es solo el principio”; no opening frames are skipped. At rest, the cloud video still loops behind the fixed cabin and static copy.
Playwright: at scroll 0 video opacity=1 / canvas opacity=0; at scroll 100 both are crossfading; at 250 video opacity=0.16 / canvas opacity=0.84; by 500 the canvas has the full sequence. At 2300 the sky chapter copy is visible. Captured `output/playwright/sky-connection-2300.png`; no console errors were observed.

## Round 09 — Remove the first-scroll ghost frame
Feedback first: “hay un frame raro al princpio de hacer el scroll, puedes arreglarlo?”
Finding: the loop and early canvas frame showed slightly different cabin-window geometry while crossfading, creating a doubled sill and window edge in Playwright captures.
Change: keep the clouds looping at rest, then pause the loop and switch to the first decoded canvas frame on scroll. This avoids compositing the mismatched cabin layers. The frame sequence remains scroll controlled and advances through “Volar es solo el principio”; reverse scroll restores the cloud loop at the top.
Playwright: captured the old overlap at scroll 100 and the corrected handoff at the same point. Verified video/loop at rest, video paused and canvas visible at scroll 100, sky copy visible at 2300, and loop restored on reverse to 0. Corrected capture: `output/playwright/hero-handoff-100-fixed.png`.
