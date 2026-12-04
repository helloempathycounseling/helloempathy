# Hello Empathy Counseling

The website for Hello Empathy Counseling. A plain static site: no frameworks, no build step.

## Structure

Everything the public can see lives in the `site/` folder. Anything outside it is project notes and is never published.

- `site/index.html`, `about.html`, `services.html`, `resources.html`, `contact.html` — main pages
- `site/404.html` — not-found page
- `site/css/style.css` — site styles
- `site/js/main.js` — mobile navigation toggle
- `site/assets/brand/` — vector logos (`logo-on-light.svg` for the header, `logo-on-dark.svg` for the footer, `mark.svg` for the heart alone), favicon and share image
- `site/assets/fonts/` — the two typefaces, stored with the site: Cormorant Garamond for large headings, Outfit for everything else
- `site/assets/images/` — site photography (`namika.jpg` is the web-sized headshot)
- `site/_headers` — tells search engines to ignore the `pages.dev` preview address
- `brandnotes.md` — brand notes
- `CONTENT-TODO.md` — content still needed from Namika

## Editing common things

- **Contact email** — search all pages for `contact@` (it is in the footer and the closing section of each page, and on `contact.html`).
- **Header, footer and the green closing box** — these repeat on every page, so a change to one needs the same change in each `.html` file.
- **Colours and fonts** — the variables at the top of `css/style.css`.
- **Missing content** — search for `TODO (Namika)` to find where each item goes.
- **Therapist bio** — in `about.html` (full bio) and `index.html` (homepage teaser).
- **Services / specialties** — in `services.html`.
- **Crisis resources** — in the footer of every page, the Home FAQ, `contact.html` and the green box on `resources.html`.

## Local preview

Any static file server works. From the project root:

```
python3 -m http.server 8000 --directory site
```

Then open `http://localhost:8000`.

## Deployment

- **Live site:** Cloudflare Pages publishes the `site/` folder of the `redesign-daylight` branch to helloempathycounseling.com. A push to that branch is live in about a minute. (Planned: switch this to `main` once GitHub Pages is turned off. See `CONTENT-TODO.md`.)
- **Previews:** any other branch gets its own preview address under `helloempathy.pages.dev`.
- **www:** a Cloudflare redirect rule sends `www.helloempathycounseling.com` to the address without `www`.
- **Domain and email:** DNS is managed in Cloudflare (IONOS is still the registrar). `contact@` and `namika@` are forwarded to the practice Gmail by Cloudflare Email Routing.
- Cloudflare serves pages without the `.html` ending (`/about`), which is why the page addresses in each page head and in `sitemap.xml` are written that way. Links between pages keep `.html` so local preview works.
