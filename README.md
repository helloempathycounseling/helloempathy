# Hello Empathy Counseling

The website for Hello Empathy Counseling. A plain static site: no frameworks, no build step.

## Structure

- `index.html`, `about.html`, `services.html`, `resources.html`, `contact.html` — main pages
- `404.html` — not-found page
- `css/style.css` — site styles
- `js/main.js` — mobile navigation toggle
- `assets/brand/` — vector logos (`logo-on-light.svg` for the header, `logo-on-dark.svg` for the footer, `mark.svg` for the heart alone), favicon, share image and brand notes
- `assets/fonts/` — the two typefaces, stored with the site: Cormorant Garamond for large headings, Outfit for everything else
- `assets/images/` — site photography (`namika.jpg` is the web-sized headshot)
- `CONTENT-TODO.md` — content still needed from Namika

## Editing common things

- **Contact email** — search all pages for `contact@helloempathycounseling.com` (it is in the footer and the closing section of each page, and on `contact.html`).
- **Header, footer and the green closing box** — these repeat on every page, so a change to one needs the same change in each `.html` file.
- **Colours and fonts** — the variables at the top of `css/style.css`.
- **Missing content** — search for `TODO (Namika)` to find where each item goes.
- **Therapist bio** — in `about.html` (full bio) and `index.html` (homepage teaser).
- **Services / specialties** — in `services.html`.
- **Crisis resources** — in the footer of every page, the Home FAQ, `contact.html` and the green box on `resources.html`.

## Local preview

Any static file server works. From the project root:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deployment

- **Preview:** Cloudflare Pages builds the `redesign-daylight` branch to `helloempathy.pages.dev`. Every push updates it within about a minute.
- **Live site:** still published from the `main` branch by GitHub Pages (`CNAME` is the GitHub Pages domain file). Nothing reaches the live site until `main` changes.
- Cloudflare serves pages without the `.html` ending (`/about`), which is why the page addresses in each page head and in `sitemap.xml` are written that way. Links between pages keep `.html` so local preview works.
- Note: Cloudflare publishes every file in the repo, including this README. Moving the site files into their own folder would stop that; it is not done yet.

## After changing css/style.css or js/main.js

Each page links to them as `css/style.css?v=3` and `js/main.js?v=3`. Raise that number in every `.html` file (search for `?v=`) so returning visitors get the new version straight away, not a saved copy of the old one.

## Notes

- No frameworks or build steps.
- Mobile-friendly and accessible.
- Contact uses a plain `mailto:` link, with the subject and a few prompts filled in. No server required.
- The button wording ("Schedule a free consultation") is the same on every page. If you change it, change it everywhere.
- The brand logo files are `assets/brand/logo-on-light.svg`, `logo-on-dark.svg` and `mark.svg`. `logo.jpg` is the original artwork they were traced from.

- `_headers` tells search engines to ignore the Cloudflare preview address (`pages.dev`). It does not affect the real domain.
