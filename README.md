# Francisco LeFebre — Master Muralist

A static website for Francisco LeFebre, a master Chicano muralist based in
Albuquerque, New Mexico. Rebuilt from the original franciscolefebre.com with a
fresh, dark, museum-gallery aesthetic.

**Plain HTML / CSS / JS — no framework, no build step.**

---

## Site structure

```
.
├── index.html          # Home — hero, recent work, explore, testimonials/press
├── about.html          # Biography, artistic foundation, exhibitions, publications, legacy
├── shop.html           # Artworks + commission deposit, policies, commission process
├── contact.html        # Three Netlify Forms (commission / media / general)
├── success.html        # Netlify Forms thank-you redirect target
├── 404.html            # Friendly not-found page
├── css/styles.css      # All styling (custom, no framework)
├── js/main.js          # Tiny vanilla JS (mobile nav, active link, smooth scroll, year)
├── images/             # frank.jpg, frank-working.jpg, caballero.jpg, pond.jpg
├── netlify.toml        # Publish dir + clean URLs + 404
├── .github/workflows/deploy.yml   # Netlify deploy on push to main
└── README.md
```

## Run it locally

No build step — just serve the folder:

```sh
cd /home/hmoss/Websites/franciscolefebre
python3 -m http.server 8000
# open http://localhost:8000
```

## Shopping — Square Buy Buttons

There is **no custom cart backend**. Each shippable product on `shop.html`
contains an HTML comment placeholder marking exactly where to paste a
[Square Buy Button](https://squareup.com/help/us/en/article/5082-create-a-buy-button)
embed snippet. There are two products:

1. **Caballero** print — $500
2. **Mural Commission Deposit** — $500 (refundable)

> The legacy "$1 Test Purchase" item from the old shop was intentionally omitted.

To wire up a product:

1. In your **Square Dashboard** → **Online** → **Checkout** (or **Items** →
   open the item → **Checkout links**), create a **Buy Button** for the item.
2. Copy the generated embed snippet (a `<div>` + one or two `<script>` tags).
3. In `shop.html`, find the block:
   `<!-- SQUARE BUY BUTTON — <product name> --> …`
   and replace the placeholder `<span class="btn …">Buy Button</span>`
   inside that product's `<div class="product__buy">` with the snippet.
4. Keep the Square item price in sync with the price shown on the page.

## Contact — Netlify Forms

`contact.html` contains three forms, each detected by Netlify automatically:

| Form `name`          | Purpose              |
| -------------------- | -------------------- |
| `commission-inquiry` | Mural / artwork commissions |
| `media-inquiry`      | Press & media requests     |
| `general-contact`    | General questions          |

Each form includes `data-netlify="true"`, a hidden `form-name` input, a
honeypot field (`bot-field`), and `action="success.html"` so successful
submissions redirect to the thank-you page. Submissions appear in
**Netlify → your site → Forms**.

---

## Deployment (GitHub Actions → Netlify)

Pushing to `main` triggers `.github/workflows/deploy.yml`, which uses
`jsmrcaga/action-netlify-deploy@v2.0.0` to deploy the repo root straight to
Netlify (production). Because the site has no build step, the workflow sets
`build_directory: "."` and no-ops the app install/build commands.

> Note: the `v2.0.0` tag of the action invokes the `netlify` CLI directly but
> does **not** install it (that step exists only on `master`). The workflow
> therefore installs `netlify-cli@17.36.1` in a preceding step; without it the
> deploy fails with `netlify: not found`.

### 1. Create the Netlify site

Create a site in Netlify (you can leave build command / publish dir blank —
`netlify.toml` declares them). You mainly need two values:

- **Site ID** — Netlify dashboard → your site → **Site configuration → Site details** →
  "Site ID" (looks like `a1b2c3d4-…`). Also visible in the site URL:
  `https://app.netlify.com/sites/<site-name>`; the Site ID is the slug/ID shown.
- **Auth token (personal access token)** —
  https://app.netlify.com/user/applications#personal-access-tokens →
  **New access token** → give it a name → copy the token (shown once).

### 2. Add the GitHub repository secrets

In your GitHub repo → **Settings → Secrets and variables → Actions →
New repository secret**, add both:

| Secret name            | Value                                  |
| ---------------------- | -------------------------------------- |
| `NETLIFY_AUTH_TOKEN`   | The personal access token from step 1. |
| `NETLIFY_SITE_ID`      | The site's Site ID from step 1.        |

That's all the workflow needs. Push to `main` and the Action deploys.

### 3. (Optional) Connect the domain

In Netlify → your site → **Domain management** add `franciscolefebre.com` and
update DNS as Netlify instructs.

---

## Create the GitHub repo & push

Using the `gh` CLI (install it first if needed):

```sh
cd /home/hmoss/Websites/franciscolefebre
gh auth login                 # one-time, follow the prompts
gh repo create franciscolefebre --public --source=. --remote=origin --push
```

If `gh` isn't available, create an empty repo `franciscolefebre` on
github.com (don't initialize it with a README), then:

```sh
cd /home/hmoss/Websites/franciscolefebre
git init
git branch -M main
git add .
git commit -m "Initial commit: Francisco LeFebre static site"
git remote add origin git@github.com:<your-user>/franciscolefebre.git
git push -u origin main
```

Then add the two repo secrets above and push to deploy.
