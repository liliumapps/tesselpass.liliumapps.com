# tesselpass.liliumapps.com

Website for Tessel Pass, the offline password manager by Lilium Apps: the
landing page and the app's privacy policy at `/privacy/` (the URL to list on
Google Play).

```bash
npm install
npm run develop   # http://localhost:8000
npm run build     # static site in public/
```

Pushing `main` deploys to GitHub Pages. Icons in `static/` and the social image
(`og-image.png`, the Play feature graphic) come from the brand kit
(`branding/apps/tessel-pass`).

The landing page shows the app in phone frames (`src/components/PhoneScreen.js`):
`static/screens/<name>.webp`, 720 × 1616 copies of the Play listing screens in
`branding/apps/tessel-pass/listing/screens`. They show the app's made-up tour
vault only; never put a real vault on this site.

When the app is on Google Play, set `released: true` in `gatsby-config.js`.
