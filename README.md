# qawithchandu — portfolio

Personal portfolio site for Chandu Syam Penumarthi, Senior QA Automation Engineer.
Plain HTML, CSS and JavaScript. No frameworks, no runtime dependencies.

**Live:** https://chandusyam.vercel.app

## How it works

- **All content lives in [`config.js`](config.js)**: copy, projects, skills, timeline, contact details, the testimonial, and the labels on the animated cursors. That is the only file you normally edit.
- [`render.js`](render.js) turns the config into HTML. The browser uses it, and so does the build step.
- [`build.mjs`](build.mjs) bakes the config into real HTML at deploy time, so search engines, link previews and visitors without JavaScript see the full page. It also generates the page title and description, the share-preview tags, `robots.txt`, `sitemap.xml` and the 404 page.
- [`index.html`](index.html) holds the layout, styles and the build-animation script.
- The "agents" in the build animation are a scripted visual effect (plain JavaScript). Nothing AI runs on the site.

## Run it locally

Open `index.html` in a browser. It builds the page itself, so edits to `config.js` show up on refresh.
The animation plays once per browser tab; add `?play` to the address to replay it, or press **Skip** / `Esc`.

## Build

```
node build.mjs      # writes ./dist  (needs Node 18+)
```

## Deploy

Deployed on Vercel. `vercel.json` runs `node build.mjs`, serves `dist/`, and sets security headers
(CSP, no framing, no MIME sniffing, referrer policy) and long caching for the fonts.
Pushing to `main` deploys to production automatically (Vercel's GitHub integration); other branches get private preview deployments.

## Layout

```
index.html   page layout, styles, animation
config.js    all content (edit this)
render.js    config -> HTML templates
build.mjs    build step (prerender, SEO tags, 404, robots, sitemap)
404.html     not-found page template
vercel.json  build + headers
assets/      avatar, share-preview image, icons, self-hosted fonts, resume PDF
```

## Notes

- Fonts (Inter, JetBrains Mono, Plus Jakarta Sans, Space Grotesk) are self-hosted and licensed under the SIL Open Font License.
- Personal content (name, email, resume, testimonial) is intentionally public on the live site.
