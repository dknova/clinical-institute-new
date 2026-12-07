# Clinical Institute

Scroll-driven WebGL landing page: DNA helix, capsule, blood cells, stethoscope with a live ECG, a first-visit clipboard checklist and a privacy padlock. Sections: DNA Testing, Dosing, Monitoring, First Visit, Privacy, Contact.

Plain static site. **No build step, no dependencies.** Upload the folder to any static host.

## Project structure

```
index.html              page markup, SEO and social meta tags
404.html                not-found page
favicon.svg             site icon
robots.txt              crawler rules (set your Sitemap URL after deploying)
_headers                security + cache headers (Netlify, Cloudflare Pages)
netlify.toml            Netlify settings (publish dir, 404)
vercel.json             Vercel settings (clean URLs, security + cache headers)
package.json            "npm start" serves the site locally
.github/workflows/pages.yml   GitHub Pages deploy on push to main
src/style.css           all styles, responsive down to 360px
src/js/gl-core.js       WebGL context, math, shaders, meshes, DNA helix, section-driven scroll
src/js/monitoring.js    stethoscope, ECG, live readout cards
src/js/checklist.js     clipboard: ticks draw on, then the board flips
src/js/privacy.js       padlock that closes on scroll, orbiting data ring
src/js/main.js          dust, blood cells, capsule, render loop
src/js/site.js          navbar menu, active-section highlight, contact form
```

Scripts are plain (non-module) files sharing one global scope. Keep the load order in `index.html`: gl-core, monitoring, checklist, privacy, main, site.

## Run locally

```
npm start          # or: python3 -m http.server 3000
```
Then open http://localhost:3000. Opening `index.html` directly also works.

## Deploy

Pick one. All of them serve the folder as is.

- **Netlify:** drag the folder onto app.netlify.com/drop, or connect the repo (publish directory `.`, no build command).
- **Vercel:** `npx vercel --prod` in this folder, or import the repo (framework: Other, no build command).
- **Cloudflare Pages:** connect the repo, build command empty, output directory `/`.
- **GitHub Pages:** push to a repo's `main` branch and set Settings > Pages > Source to "GitHub Actions". The included workflow publishes it. (On a project site served from a sub-path, change the absolute `/src/style.css` and `/favicon.svg` links in `404.html` to relative ones.)
- **Any other host (S3, nginx, cPanel):** upload `index.html`, `404.html`, `favicon.svg`, `robots.txt` and `src/`.

## Before you go live

1. Replace the placeholder contact details (`appointments@institute.example`, `privacy@institute.example`, `+91 98878 78889`) in `index.html` and `src/js/site.js`.
2. Review the privacy, DNA-testing and "what happens next" copy against what the clinic actually does. It is draft wording.
3. The contact form opens the visitor's email app (mailto). To store submissions, point it at a form service and relax `form-action` / `connect-src` in the security headers.
4. Add a canonical URL, a sitemap and Open Graph image once you have a domain (`<link rel="canonical">`, `og:image`, `og:url` in the `<head>`).
5. Fonts (Fraunces, Manrope) load from Google Fonts. To self-host them, download the files, add `@font-face` rules to `style.css` and remove the Google entries from the `<head>` and the CSP.

## Notes

- Security headers include a strict Content-Security-Policy (no inline scripts or styles). If you add third-party scripts or analytics, allow them in `_headers` and `vercel.json`.
- Needs a browser with WebGL. Without it, the text content stays readable and a notice is shown. Respects `prefers-reduced-motion`.
- How scenes follow sections: `designP()` maps scroll so each section's centre lands where its scene was authored, `SECV` fades the monitoring, visit and privacy scenes with their section's text, and `SECP.visit` drives the pinned tick-then-flip sequence of the first-visit clipboard.
