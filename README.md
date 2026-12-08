# Arya AI Web Studio — Next.js + Tailwind CSS

A responsive, English-language studio landing page inspired by the visual rhythm of the supplied Behance reference: centered editorial hero, oversized typography, strong blue divider bars, numbered section labels, long-form project showcase, desktop/mobile mockups, and a dark closing contact area.

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

To create a production build:

```bash
npm run build
npm run start
```

## Personalise the site

- Contact email: search for `aryakabira017@gmail.com` in `app/page.tsx` and replace it if needed.
- Brand name: edit the `ARYA` and `AI WEB STUDIO` text in `components/BrandMark.tsx`.
- Location: edit the footer location in `app/page.tsx`.
- Photos / portfolio screenshots: replace the visual assets in `public/images`. See `public/images/README.md` for exact filenames and recommended use.
- Main copy: all customer-facing text is in English and can be edited in `app/page.tsx`.

## Main files

- `app/page.tsx` — page structure and content
- `app/globals.css` — layout, responsive rules, typography, transitions, and hover effects
- `components/` — reusable brand mark, photo frame, and numbered section label
- `public/images/` — replaceable sample visuals

## Note about the images

Only the Behance screenshot was attached as a design reference; no separate personal photos or project screenshots were attached. The supplied SVGs are original placeholder mockups, not photos from the reference. Replace them with your own images before publishing to make the portfolio genuinely yours.
