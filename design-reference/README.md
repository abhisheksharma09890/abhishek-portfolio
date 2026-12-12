# Design reference (read-only)

Approved mockups for each section, as canvas HTML. Match their look and motion; rebuild as React.
They use canvas-only syntax ({{hole}}, <sc-for>, <sc-if>, support.js, /_blob/ image URLs): ignore it.
The /_blob/ images map to public/images/: portrait-bw.png (hero cutout) and portrait.jpg (colour photo).

| File | Section |
|---|---|
| Main.dc.html | 00 Hero |
| Experience.dc.html | 01 Experience (Category Control Tower + 3D store) |
| Arc.dc.html | 02 Data arc |
| Badges.dc.html | 03 Roles (hanging badges) |
| Cases.dc.html | 04 Cases (fanned deck) |
| Projects.dc.html | 05 Projects (gallery coverflow) |
| Extra.dc.html | 06 Off the pitch (stadium) |
| Stillness.dc.html | 07 Stillness (temple, neural switch, EQ pillars) |
| Contact.dc.html | 08 Flight log (boarding-pass form) |

## Screenshots (`screenshots/`)

One still per section, taken from the approved canvas, so you can compare your build side by side. Numbering follows the final section order (00–08).

Read them with these limits in mind:
- They are **static frames**. Scroll-driven moments (the deal of the five cases, the football kick, the dolly into the temple) show their **starting state**; the written spec in `CLAUDE.md` is the source of truth for motion.
- The **portrait is missing** in the hero, hanging badge and projects dock (a broken-image icon with alt text). Use `public/images/portrait-bw.png` and `portrait.jpg`.
- Fonts in the stills may differ slightly from Instrument Serif / Inter / JetBrains Mono. Use the fonts named in `CLAUDE.md`.
- The mockup footer on the Flight log still says "Built with Claude Code · Vercel". Ignore the word Vercel: the site is hosted on Cloudflare Pages, and `CLAUDE.md` gives the final footer text.
- The 3D store, heatmap, brain network and temple are stylised illustrations, not data.
