# Francisco LeFebre — Master Muralist

A single, minimal landing page for Francisco LeFebre, a master Chicano
muralist based in Albuquerque, New Mexico. Gallery-style: dark, quiet,
image-dominant, almost nothing on the page.

**Plain HTML / CSS / JS — no framework, no build step.**

This is a foundation. The three links (Work / About / Contact) are
placeholder anchors for now; the site expands back out from here.

---

## Site structure

```
.
├── index.html      # The whole page: hero, one paragraph, three links, footer
├── style.css       # All styling (custom, no framework)
├── main.js         # Tiny vanilla JS (scroll fade-in + year)
├── images/          # frank.jpg, frank-working.jpg, caballero.jpg, pond.jpg
├── netlify.toml    # Publish dir (root, no build)
├── .github/workflows/deploy.yml   # Netlify deploy on push to main
└── README.md
```

## The page

1. **Hero** — full-viewport background (`images/frank.jpg`, the artist's
   portrait) with a subtle bottom-up dark gradient. The crop is anchored
   upward so the portrait stays the focus on wide screens. Bottom-left:
   "Francisco LeFebre" in Cormorant Garamond, with a small letter-spaced
   tagline beneath. A subtle chevron scroll indicator at the bottom.
2. **Intro** — one short paragraph (the opening of the bio) and three
   understated small-caps links: Work / About / Contact (`href="#"`).
   Fades in on scroll.
3. **Footer** — the name, "Albuquerque, New Mexico", and the copyright line.

That's it. No shop, no forms, no testimonials, no nav bar, no grids.

## Design tokens

- Background: `#1a1917` (warm dark charcoal)
- Text: `#e8e4dd` (warm off-white)
- Accent: `#c4756a` (terracotta — used only for the scroll indicator and
  link hover)
- Display font: Cormorant Garamond (the artist's name)
- Body font: Inter

## Run it locally

No build step — just serve the folder:

```sh
cd /home/hmoss/Websites/franciscolefebre
python3 -m http.server 8000
# open http://localhost:8000
```

---

## Deployment (GitHub Actions → Netlify)

Pushing to `main` triggers `.github/workflows/deploy.yml`, which uses
`jsmrcaga/action-netlify-deploy@v2.0.0` to deploy the repo root to Netlify
(production). The site has no build step, so the workflow sets
`build_directory: "."` and no-ops the app install/build commands.

> Note: the `v2.0.0` tag of the action invokes the `netlify` CLI directly
> but does **not** install it (that step exists only on `master`). The
> workflow therefore installs `netlify-cli@17.36.1` in a preceding step;
> without it the deploy fails with `netlify: not found`.

### Required repository secrets

| Secret name            | Value                                  |
| ---------------------- | -------------------------------------- |
| `NETLIFY_AUTH_TOKEN`   | Netlify personal access token          |
| `NETLIFY_SITE_ID`      | The site's Netlify Site ID (UUID)      |

Both are already configured as encrypted secrets in the GitHub repo.
