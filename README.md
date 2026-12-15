# Fieldwork Sporting Goods

A React and Vite interview demo inspired by the campaign photography, video, and category browsing on [KC Tool](https://kctool.com/). The catalog, prices, and shipping offer are illustrative. The bag stays in the current browser.

## Run locally

Use Node.js 24. From this folder run `npm ci` and `npm run dev`.

## Production preview

Run `npm run build`, then `npm run preview -- --host 127.0.0.1 --port 4173`. Open the printed address. With the preview running and Chrome installed, use `npm run audit:mobile` in another terminal for a mobile Lighthouse report.

The build writes a static site to `dist/` with relative asset URLs. Serve that folder from a private static host when ready. The HTML includes a noindex directive. Restrict access at the host if the preview must be private.

## Media

The basketball loop is 3.5 seconds and the other ambient clips are five seconds. All use silent H.264 and WebP posters. Every clip has a smaller mobile rendition. Each collection video plays while at least 35% visible, including when multiple collections share the viewport. Hidden tabs and dialogs pause ambient playback. Reduced motion and data saving start with posters and allow explicit playback.

Open **Media Credits** in the storefront footer for a visual source list. The following files live in `public/media/`. The Mixkit product images are still frames. The other product views are crops of the linked photographs.

| Source | Local files |
| --- | --- |
| [Mixkit · Basketball player dribbling](https://mixkit.co/free-stock-video/basketball-player-dribbling-ball-744/) | `basketball-loop.mp4`, `basketball-mobile.mp4`, `basketball-poster.webp`, `basketball-front.webp`, `basketball-detail.webp` |
| [Mixkit · Basketball players practicing](https://mixkit.co/free-stock-video/basketball-players-practicing-2287/) | `practice-loop.mp4`, `practice-mobile.mp4`, `practice-poster.webp`, `practice.mp4`, `film.jpg` |
| [Mixkit · Soccer penalty kick](https://mixkit.co/free-stock-video/close-shot-of-a-soccer-player-shooting-a-penalty-43494/) | `soccer-loop.mp4`, `soccer-mobile.mp4`, `soccer-poster.webp`, `soccer-front.webp`, `soccer-detail.webp` |
| [Mixkit · Weight training](https://mixkit.co/free-stock-video/man-lifting-weights-in-the-gym-100544/) | `strength-loop.mp4`, `strength-mobile.mp4`, `strength-poster.webp`, `strength-front.webp`, `strength-detail.webp` |
| [Unsplash · Basketball](https://images.unsplash.com/photo-1519861531473-9200262188bf) | `indoor-ball-front.webp`, `indoor-ball-detail.webp` |
| [Unsplash · Soccer ball](https://images.unsplash.com/photo-1574629810360-7efbbe195018) | `training-ball-front.webp`, `training-ball-detail.webp` |
| [SKLZ · Agility Cones](https://sklz.com/products/agility-cones-0127) · [Original photo](https://sklz.com/cdn/shop/files/ggi2jg1dsqjylvbo40hz_1.jpg?v=1740080810&width=500) | `cones-front.webp`, `cones-detail.webp` |
| [SKLZ · Activation Bands](https://sklz.com/products/activation-bands) · [Original photo](https://sklz.com/cdn/shop/files/SKLZ_12260_Activation_Bands_MV.jpg?v=1791377993&width=500) | `bands-front.webp`, `bands-detail.webp` |
| [ProsourceFit · Rubber Medicine Ball](https://www.prosourcefit.com/products/rubber-medicine-ball) · [Original photo](https://www.prosourcefit.com/cdn/shop/files/Rubber-Medicine-Ball-4lb-01-Shopify.jpg?v=1748891433&width=500) | `medicine-front.webp`, `medicine-detail.webp` |

The Fieldwork logo and favicon share `public/mark.svg`. The interface icons are inline SVG paths in `src/main.jsx`. Both were created for this demo.
