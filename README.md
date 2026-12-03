# AMBIO-N website

Restored AMBIO-N / CircularSource marketing site, rebuilt in **Next.js (React, TypeScript)** from the
2021–22 *AMBIO-N Website Redesign* Figma file. Copy the design left as placeholder was filled from the
original WordPress site (ambio-n.com, via the ambio-n.netlify.app mirror).

## Pages

| Route | Source |
| --- | --- |
| `/` | Figma “Home Desktop” / “Home Mobile” |
| `/about/` | Figma “About Us Desktop Alt 01” / mobile |
| `/case-studies/` | Figma “Case Studies” – filterable, searchable, load-more |
| `/privacy-policy/` | Restored verbatim from the 2019 WordPress site |

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
```

## Editing content

All copy, team members, logos, stats and the thought-leadership library live in
[`lib/content.ts`](lib/content.ts). `MARKETPLACE_URL` there controls where Login / Register /
Browse materials point.

## Deploy

Configured for Netlify (`netlify.toml`): build `npm run build`, publish `out`. The contact form
posts to Netlify Forms (form definition in `public/__forms.html`).
