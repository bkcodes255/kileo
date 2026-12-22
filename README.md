# briankileo.com

My portfolio site. It's a Next.js app exported as static files, so there is no
server behind it.

## Run it

```bash
npm install
npm run dev
```

The site opens at http://localhost:3000.

## Check it the way Cloudflare serves it

```bash
npm run build
npm start
```

`npm run build` writes the site to `out/`. `npm start` serves that folder with
Cloudflare's local server, including the 404 page and the caching rules.

## Publish it

Merging to `master` publishes the site. Cloudflare Workers Builds runs
`npm run build`, then `npx wrangler deploy`, which reads `wrangler.jsonc`.

The old address, briankileo.vercel.app, forwards here through `vercel.json`. Once
nothing links to it any more, delete that file and the Vercel project.

## Where things are

| What | Where |
|---|---|
| Work, experience and project text | `src/lib/content.ts` |
| Resume download | `public/resume.pdf` |
| Card shown when the link is shared | `src/app/opengraph-image.png`, drawn from `design/link-card.html` |
| Addresses given to search engines | `src/app/sitemap.xml` |
