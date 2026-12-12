# To collect from Abhishek

Every gap below shows on the site as a dashed orange placeholder until it is filled in.
Edit the file named in the last column, push, and the site updates.

## Missing facts and links

| Needed                                                         | Placeholder on the site         | Where to edit                           |
| -------------------------------------------------------------- | ------------------------------- | --------------------------------------- |
| Email address                                                  | `[ADD: email address]`          | `content/site.ts` → `email`             |
| LinkedIn URL                                                   | `[ADD: LinkedIn URL]`           | `content/site.ts` → `linkedin`          |
| LinkedIn QR code                                               | `[ADD: LinkedIn QR]`            | save as `public/images/linkedin-qr.svg` |
| Résumé PDF                                                     | placeholder PDF                 | replace `public/resume.pdf`             |
| GitHub or repo link for each project                           | `[ADD: GitHub link]`            | `content/projects.ts`                   |
| Boardroom Brawlz: the brief and the team's call, plus own role | `[ADD: the brief and our call]` | `content/cases.ts`                      |
| Perfora: own role                                              | `[ADD: my part]`                | `content/cases.ts`                      |
| ISRO (IIRS) internship year                                    | `[ADD: year]`                   | `content/roles.ts`                      |
| Masters' Union start year                                      | not shown                       | `content/roles.ts`                      |
| Paste Motion: launch date                                      | `[ADD: launch date]`            | `content/projects.ts`                   |
| Paste Motion: live link                                        | `[ADD: live link]`              | `content/projects.ts`                   |

## Please confirm

- `[CONFIRM: wording]` "2 championships vs Gulf teams" (Off the pitch stats), in `content/offThePitch.ts`
- The 2026–27 hotel tariffs are fine to show publicly (the role ended in March '26), in `content/experience.ts`
- Priest attire in the temple illustration: saffron upper cloth, white dhoti, small tilak line
- Optional: the name and timing of the daily practice

## Accounts and hosting

- Formspree form ID → `NEXT_PUBLIC_FORMSPREE_ID`. Until it is set, the form says it is not connected.
- Cloudflare Turnstile site key → `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, with the secret key entered in Formspree
- Cloudflare Web Analytics token → `NEXT_PUBLIC_CF_BEACON_TOKEN`
- Optional: a custom domain → `NEXT_PUBLIC_SITE_URL`
