# Nelson Cakes — Static Site

A simple, beautiful static website for Nelson's cakes in Kampala.

## Structure
- `index.html` — main page (hero, gallery, services, testimonials, contact, order form)
- `styles.css` — responsive styles and theme
- `script.js` — light JavaScript for form and lightbox

## Local Preview
Open `index.html` in your browser, or serve locally:

```bash
# Python 3
python3 -m http.server 5173
# then visit http://localhost:5173/cake-website/
```

## Deploy Options
### Netlify
1. Create a new site from your repo.
2. Set build command: none
3. Publish directory: `cake-website`
4. Deploy.

### GitHub Pages
1. Move `cake-website` contents into the repo root or set Pages to `/(root)`.
2. In repo settings → Pages, select branch: `main` and folder: `/root` (or `/docs` if you move files there).
3. Save and wait for the site to build.

### Vercel
1. Import the repo in Vercel.
2. Framework preset: `Other`.
3. Output directory: `cake-website`.
4. Deploy.

## Customization
- Replace Unsplash placeholders in `index.html` with real photos.
- Update contact info in the Contact section.
- Adjust colors in `styles.css` under `:root`.

## SEO Basics
- Update `<title>` and meta description in `index.html`.
- Add a `favicon.ico` in `cake-website/` and reference it in the `<head>`.


