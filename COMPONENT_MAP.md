# Components
app/page.tsx: semantic navigation, editorial services, contact and footer.
components/cinema/scenes.ts: chapter ranges, durations, copy and composition.
components/cinema/CinematicJourney.tsx: frame cache, canvas renderer and GSAP scene timeline.
components/RequestCallForm.tsx: accessible labels, native validation, pending and error feedback.
app/api/request-call/route.ts: validated server-side forwarding to CONTACT_WEBHOOK_URL; 503 when unconfigured, never simulated success.
app/sky.css: responsive art direction and reduced-motion fallback.
