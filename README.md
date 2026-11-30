# Kaushal Khatri portfolio

Install dependencies with `npm ci`, then run `npm run dev`. Use `npm run build` for a production build in `dist/` and `npm run preview` to serve that build locally.

## Replace portfolio placeholders

Edit `src/data/portfolio.js` and put images in `public/`. Set `profile.portrait` to the portrait URL. For each project, fill in `image`, `imageAlt`, `description` and `category` once the source material is available. Set `tools` only when confirmed and add `caseStudy` only when the destination is available. Public assets can be referenced with root-relative paths such as `/eatzo.webp`.

## Configure EmailJS

1. In the [EmailJS dashboard](https://dashboard.emailjs.com/), connect an email service and copy its **Service ID** from **Email Services**. Open your template under **Email Templates** to get its **Template ID**, and copy your **Public Key** from **Account**.
2. In this project folder, next to `package.json`, copy `.env.example` to `.env.local` and replace all three placeholder values. In PowerShell, run `Copy-Item .env.example .env.local` if `.env.local` does not already exist. Vite bundles `VITE_*` values in browser code. Use the EmailJS **Public Key** only.
3. Set a fixed **To Email** in the template, using Kaushal's inbox or an inbox you control for testing. Set **Reply To** to `{{user_email}}`, **Subject** to `{{subject}}`, and include `{{user_name}}`, `{{user_email}}` and `{{message}}` in the message body. Use a verified sender address for **From Email**. If your EmailJS account restricts origins, allow your local preview origin and your published site origin.
4. Restart `npm run dev`, open the printed local URL, and submit a short test message from **Contact**. Check that the success message appears, the fields clear, and the email arrives in the template's recipient inbox. If it fails, recheck the three values, the connected email service, and the origin settings. Failed submissions keep the entered text for retry.
5. For the hosted portfolio, set the same values in the Vite build environment, run a fresh production build, and deploy that build. Existing static assets use the settings from their last build.

The form sends directly through EmailJS. If configuration is missing, the form displays an unavailable message. If EmailJS rejects a submission, the browser console logs the SDK error with its status and response, when available. See the [EmailJS sendForm documentation](https://www.emailjs.com/docs/sdk/send-form/) for the field-to-template mapping.

The hero art was created with the built-in image generation tool. The optimized versions are `public/hero-art.webp` and `public/hero-art-small.webp`.

> Abstract 3D artwork for the right half of a premium UX designer’s dark portfolio hero. A single asymmetric folded torus made of ribbed polished chrome ribbons, suspended diagonally, with luminous lavender edges and subtle cobalt reflections. Near-black #08080c studio background, fading to solid near-black at all four edges. High contrast, clean silhouette, centered square composition with generous margins. No text, no logos, no people, no UI.

