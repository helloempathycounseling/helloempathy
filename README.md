# Hello Empathy Counseling

The website for Hello Empathy Counseling — a static site hosted on **GitHub Pages**.

## Structure

- `index.html`, `about.html`, `services.html`, `resources.html`, `contact.html` — main pages
- `404.html` — not-found page
- `css/style.css` — site styles
- `js/main.js` — mobile navigation toggle
- `assets/brand/` — vector logos (`logo-on-light.svg` for the header, `logo-on-dark.svg` for the footer, `mark.svg` for the heart alone), favicon, share image and brand notes
- `assets/fonts/` — the site typeface (Outfit), stored with the site
- `assets/images/` — site photography (`namika.jpg` is the web-sized headshot)
- `CONTENT-TODO.md` — content still needed from Namika

## Editing common things

- **Contact email** — search all pages for `helloempathycounseling@gmail.com` (it is in the footer and the closing section of each page, and on `contact.html`).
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

The site deploys automatically from the `main` branch via GitHub Pages. The custom domain is configured in `CNAME` (`helloempathycounseling.com`).

## Notes

- No frameworks or build steps.
- Mobile-friendly and accessible.
- Contact uses a plain `mailto:` link — no server required.

- `_headers` tells search engines to ignore the Cloudflare preview address (`pages.dev`). It does not affect the real domain.
