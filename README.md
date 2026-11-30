# Kaushal Khatri portfolio

Install dependencies with `npm ci`, then run `npm run dev`. Use `npm run build` for a production build in `dist/` and `npm run preview` to serve that build locally.

## Replace portfolio placeholders

Edit `src/data/portfolio.js` and put images in `public/`. Set `profile.portrait` to the portrait URL. For each project, fill in `image`, `imageAlt`, `description` and `category` once the source material is available. Set `tools` only when confirmed and add `caseStudy` only when the destination is available. Public assets can be referenced with root-relative paths such as `/eatzo.webp`.

The contact form uses native field validation and opens a populated email draft on the visitor’s device. It requires an email app or browser mail handler to finish sending.

The hero art was created with the built-in image generation tool. The optimized versions are `public/hero-art.webp` and `public/hero-art-small.webp`.

> Abstract 3D artwork for the right half of a premium UX designer’s dark portfolio hero. A single asymmetric folded torus made of ribbed polished chrome ribbons, suspended diagonally, with luminous lavender edges and subtle cobalt reflections. Near-black #08080c studio background, fading to solid near-black at all four edges. High contrast, clean silhouette, centered square composition with generous margins. No text, no logos, no people, no UI.

