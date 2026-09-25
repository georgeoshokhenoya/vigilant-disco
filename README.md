# Lorem Ipsum Skincare — Red/White Concept

A static, single-page site concept: pen-shaped custom cursor, spotlight zoom on
hover, and a live Tritone/Quadtone image-filter toggle, in a red-and-white palette.

## Files

```
index.html    → page markup
styles.css    → all styling
script.js     → cursor, spotlight, tone-switch, and background animation logic
vercel.json   → deployment config (no build step needed)
```

No build tools, frameworks, or dependencies — just static files.

## Deploy to GitHub

1. Create a new repository on GitHub (don't initialize it with a README).
2. In this folder, run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```

## Deploy to Vercel

**Option A — Vercel dashboard**
1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repo you just pushed.
2. Framework preset: choose **Other** (it's a static site, no build command needed).
3. Leave the build command and output directory blank.
4. Click **Deploy**.

**Option B — Vercel CLI**
```bash
npm i -g vercel
vercel
```
Follow the prompts (link to your Vercel account, accept the defaults) and it will deploy directly from this folder.

## Notes

- Fonts (Space Grotesk, Inter) load from Google Fonts via `<link>` tags in `index.html` — no local font files needed.
- All product "photos" are inline SVG so the Tritone/Quadtone filters have something to act on. Swap in real `<img>` tags later; the hover/zoom/filter CSS classes will keep working the same way as long as you keep the `.img-box > svg` (or `img`) + `.spotlight` structure.
