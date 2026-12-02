# ClickPost post-purchase onboarding prototype

Static, dependency-free prototype (HTML + CSS + JS). The toggle at the top switches between:

- **Current flow (v0)**: replica of today's ClickPost setup, rebuilt from screenshots.
- **Proposed flow (v1 draft)**: guided setup based on Kaching's onboarding, rebuilt in the ClickPost theme without AI. It also borrows ReConvert's annotated Shopify-settings guide and AfterSell's setup guide.

Links can point straight at a page: `#v0` / `#v1` open the app home (where merchants land), `#v0/upsell` / `#v1/upsell` open the Upsell page. The sidebar's app name goes to home, and "Upsell" goes to the Upsell page.

After changing any CSS/JS file, bump the `?v=` number in `index.html` so browsers don't serve stale copies.

## Run locally
Open `index.html` in a browser (double-click works), or serve the folder:

```
npx serve .
```

## Deploy to Vercel
From this folder:

```
npx vercel          # preview URL
npx vercel --prod   # production URL
```

Or drag the `site` folder into vercel.com → Add New → Project. No build step, no framework preset ("Other").

## Files
- `index.html`: shell, version toggle
- `styles.css`: ClickPost theme (shared)
- `v1.css`: v1-only components
- `home.js`: app home (both versions; v1 adds the setup card)
- `v0.js`: current flow
- `v1.js`: proposed flow (example store data and rules at the top of the file)
