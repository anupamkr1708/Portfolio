# Anupam Kumar — portfolio

Next.js 15 · TypeScript · Tailwind 3 · Three.js · Framer Motion.

## Quick start (fresh machine)

Requires Node.js 20 or newer.

```bash
cd portfolio
npm install
npm run dev        # http://localhost:3000
npm run build      # production build, with typecheck and lint
```

**On Windows with WSL:** copy the folder into the Linux filesystem first. Running Node from a Windows path (`/mnt/c`, `/mnt/g`) is slow and can fail with `EIO` write errors.

```bash
mkdir -p ~/projects && cp -r /mnt/c/Users/<you>/Downloads/portfolio ~/projects/
cd ~/projects/portfolio && npm install && npm run dev
```

## Where things live

| To change | Edit |
|---|---|
| Name, role, hero headline and intro, the three about-me columns, email, links | `src/content/profile.ts` |
| Case studies, decisions, metrics, diagrams, videos, other projects | `src/content/work.ts` |
| Roles, education, achievements | `src/content/experience.ts` |
| Impact numbers and stack | `src/content/results.ts` |
| Hero video and poster | `public/videos/intro.mp4`, `public/images/intro-poster.webp` (`components/ui/HeroVideo.tsx`) |
| 3D background (node count, colours, pulse timing) | `src/components/scene/GraphScene.tsx` |
| Animated AetherCV view | `src/components/ui/QueryFlowScene.tsx` |
| Animated covers for LeadBoost, Ayurgenix, ReleasePilot, SentinelAI (stages, copy, outcome) | `src/content/flows.ts` (drawn by `FlowScene.tsx`, timed by `FlowCover.tsx`) |
| Résumé | replace `public/resume.pdf` |

## Media

**Featured projects** (LeadBoost, AetherCV) show a tabbed frame next to the text. Add a `panel` to the project in `work.ts`: `variant: 'diagram'` for architecture diagrams (full-bleed) or `'screenshot'` for product screenshots (inset). A panel with `kind: 'animation'` renders a built-in animated view. Extra diagrams go in `gallery.slides`, which opens as a slide viewer.

**Other projects** show a card. Their popup holds the `architecture` slides and the `video`. Each card cover is an animated flow: set `flow` on the project and edit its stages in `src/content/flows.ts`.

**Videos:** put the file in `public/videos/` (MP4, H.264), set `src` and `poster` on the project's `video` (LeadBoost, AetherCV, and Ayurgenix already have theirs), and add `captions` (WebVTT) for narration. Re-encode large files first:

```bash
ffmpeg -i input.mp4 -c:v libx264 -crf 29 -preset slow -pix_fmt yuv420p -c:a aac -b:a 80k -movflags +faststart public/videos/name.mp4
```

Slots without a file show placeholders in `npm run dev` and are **hidden in production**. Set `NEXT_PUBLIC_SHOW_PLACEHOLDERS=true` to show them on a preview deploy. Once several videos are in the repo, consider hosting them on Cloudflare Stream, Vimeo, or unlisted YouTube.

## Before you deploy

1. **Confirm the bracketed numbers.** The résumé shows `[91]%`, `[0.85]` and `[120]` in square brackets for the insolvency-law RAG. They are used as written (marked `CONFIRM` in `experience.ts` and `results.ts`). Verify them and remove the brackets from `public/resume.pdf`.
2. **Check the email address** in `profile.ts` against the one on the résumé.
3. **Keep the résumé and site consistent.** The résumé says "Independent AI Engineer (Contract)"; the hero and Experience say "Founder, Nupryx AI".
4. **AetherCV faithfulness:** the résumé says 0.76 and the repository README says 0.75. Use whichever your evaluation run produced.
5. Set `NEXT_PUBLIC_SITE_URL` in Vercel if you add a custom domain (canonical URL, sitemap, social card).

## Design notes

- Colour carries meaning: ember (`#ffb067`) marks retrieved evidence in the 3D scene and the animated AetherCV view, and nothing else.
- Every figure on the page comes from the résumé or a repository README and names its sample size.
- The background and animated views respect `prefers-reduced-motion`; the hero video can be paused or given sound.
- Architecture diagrams are shown exactly as supplied, except that one out-of-scope note box was removed from the AetherCV complete-system diagram.
