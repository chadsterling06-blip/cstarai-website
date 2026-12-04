# cstarai.org

CSTAR AI's website: a portfolio with a 3D hero. Static files, with no framework and no server.

- `index.html`, `assets/site.css`, `assets/site.js`: the page.
- `src/hero3d.js`: the three.js hero scene. Edit it, then run `npm install && npm run build` to rebuild `assets/hero3d.js`.
- `assets/vendor/`: GSAP, ScrollTrigger and Lenis, vendored so the site makes no third-party requests.
- `assets/img/`: stand-in stock photos from Unsplash (Unsplash License). They will be swapped for real photos.
- `DESIGN.md`: the design lock. `MIGRATION.md`: the domain move checklist (nothing done yet).
- `screenshots/`: reference shots (desktop 1440×900, phone 390×844).

Preview locally: `npm run serve`, then open http://localhost:8080.
Status: rough build waiting on Chad's verdict. Not deployed, and no DNS has changed.
