# Abhishek Sharma: Data → Decisions

A single-page portfolio in nine sections, exported as a fully static site.

**Stack:** Next.js 15 (static export), React 19, TypeScript, Tailwind CSS v4 with CSS Modules, GSAP ScrollTrigger, Lenis. All 3D is plain CSS.

## Run it

Needs Node 20 or newer and pnpm.

```bash
pnpm i
pnpm dev        # http://localhost:3000
pnpm build      # writes the site to out/
pnpm start      # serves out/ on port 4173
```

## Edit the content

All copy and numbers live in `content/`, one file per section. Components never hard-code facts.

| File             | Section                                             |
| ---------------- | --------------------------------------------------- |
| `site.ts`        | name, email, LinkedIn, résumé, nav labels           |
| `hero.ts`        | 00 Hero                                             |
| `experience.ts`  | 01 Experience: the six dashboard tabs and the store |
| `data.ts`        | 02 Data                                             |
| `roles.ts`       | 03 Roles                                            |
| `cases.ts`       | 04 Cases                                            |
| `projects.ts`    | 05 Projects                                         |
| `offThePitch.ts` | 06 Off the pitch                                    |
| `stillness.ts`   | 07 Stillness                                        |
| `flight.ts`      | 08 Flight log and the form                          |

Text in square brackets such as `[ADD: launch date]` renders as a visible placeholder. Open ones are listed in [TODO.md](TODO.md).

`pnpm audit:facts` checks that every number in `content/` appears in the build brief and that every placeholder is in `TODO.md`. The brief is not in this repo, so the number check only runs on a machine that has it.

## Environment variables

Copy `.env.example` to `.env.local`. All are public build-time values; never commit a secret.

| Variable                         | Purpose                                                                  |
| -------------------------------- | ------------------------------------------------------------------------ |
| `NEXT_PUBLIC_FORMSPREE_ID`       | Formspree form ID. Without it the form reports that it is not connected. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key (optional)                                 |
| `NEXT_PUBLIC_CF_BEACON_TOKEN`    | Cloudflare Web Analytics token (optional)                                |
| `NEXT_PUBLIC_SITE_URL`           | Canonical origin, no trailing slash                                      |

## Test

```bash
pnpm lint && pnpm typecheck
NEXT_PUBLIC_FORMSPREE_ID=test pnpm build
pnpm test       # Playwright against out/
pnpm lhci       # Lighthouse against out/
```

## Deploy

**Cloudflare Pages:** connect the repo under Pages → Create → Connect to Git.

- Build command: `pnpm install --frozen-lockfile && pnpm build`
- Output directory: `out`
- Environment: `NODE_VERSION=20` plus the variables above

Pull requests get preview URLs, and `main` deploys to production. Caching and security headers are in `public/_headers`.

**Netlify** works as a fallback: `netlify.toml` is ready.

## How motion works

- CSS describes the finished state. GSAP scenes (`useScene`) only animate towards it, so reduced motion and a failed script both leave readable content.
- Loops pause off-screen: `MotionRoot` toggles `data-live` on each section.
- Never put `opacity`, `filter` or `mix-blend-mode` on an element that holds a `preserve-3d` scene. It flattens the scene.
- `node scripts/store-poster.mjs`, `temple-poster.mjs` and `social.mjs` regenerate the phone stills, social image and placeholder résumé with the dev server running.

## Scroll scenes and sound

- `components/interludes` holds the three full-screen scenes between sections. Their words are in `content/interludes.ts`; timing is in `components/dots/scenes.ts`.
- `components/dots` draws the dots with plain WebGL. A formation is a list of positions and colours; `scenes.ts` says when one melts into the next. Scenes are built just before they appear and drawn only while on screen.
- `components/sound` makes every sound in the browser, with no audio files. It is off until the visitor presses Sound, and its code is only fetched then. Call `cue('…')` to mark a moment.
- With reduced motion each scene is a still picture with all of its text showing.
- `components/dots/land.ts` is drawn from Natural Earth (public domain).
