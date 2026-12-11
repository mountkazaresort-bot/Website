# Mount Kaza — Website

A static HTML/CSS/JavaScript implementation of the approved Mount Kaza V2 editorial website with the V3 SVG asset library. No build tools, package installation, database, internal booking engine, or payment service required.

## Run locally
1. Extract the entire ZIP into a folder. Do not open index.html from inside the ZIP.
2. Open index.html in a current browser, or serve the folder with `python -m http.server 8000` and visit `http://localhost:8000/`.
3. For editing, open the folder in VS Code or another editor. Keep the asset folders and relative paths intact.

## Set the real contact details (required)
Edit `js/config.js`. Set `whatsapp` to the international number as digits (country code included), `phone` to the public phone number including country code, `airbnb` to the full HTTPS Airbnb listing URL, and `email` to the actual public address. `whatsappMessage` controls the pre-filled enquiry message. No sample or guessed contacts are shipped. Until configured, the buttons display a clear unavailable-channel dialog instead of contacting a third party. WhatsApp/Airbnb are external links; telephone and email use tel: and mailto: respectively. The site does not handle bookings, payments, or collect guest data.

## File layout
- `index.html`: the approved layout and copy; semantic HTML and gallery triggers.
- `css/style.css`: core styles, hover transitions, lightbox, typography.
- `css/responsive.css`: tablet/mobile adjustments, sticky contact bar.
- `js/config.js`: contact settings, edit this first.
- `js/script.js`: mobile navigation, contact links, gallery, reveal animation and reduced-motion support.
- `assets/images/`: six unique photographs copied byte-for-byte from the approved prototype (already cropped/resized in the previous design). No AI photographs.
- `assets/logos/`: approved sanctuary logo variants. Logo artwork used in the page is byte-for-byte identical to the V2 prototype.
- `assets/icons/`: standard, compact and editorial V3 icons. The site uses the matching V3 path geometry inline so it can inherit text colour and also work in the single-file preview.
- `assets/patterns/`: optional decorative SVGs from V3, not inserted into the approved layout unnecessarily.
- `assets/web/`: SVG sprites, favicon alternatives and design tokens.
- `favicon.svg`: branded site icon.
- `robots.txt`: basic crawler configuration.
- `sitemap.example.xml`: template; replace example.com with the actual HTTPS domain, rename to sitemap.xml, and add a Sitemap line to robots.txt before publishing. Do not publish the example as-is.
- `TEST-REPORT.json`: browser-rendered standalone equivalence test report.

## Typography
The reference uses EB Garamond 08 Regular / Italic and Inter Regular / Medium / SemiBold. Local fonts are preferred for fidelity, with the Google Fonts stylesheet providing web-font fallback if not installed. No font binaries are bundled. If offline or if the font service is blocked, Georgia/Arial or other installed fallback fonts may render differently. The site can run without an external font request if you remove the Google Fonts stylesheet link. Web-font loading and appearance on other devices still require testing; review third-party font/privacy requirements before launch.

## Host the site
Publish the contents of this folder (index.html should be at the site root) on any static host, such as GitHub Pages, Cloudflare Pages, Netlify, or a regular web server. No special build command is necessary. Add the real contact settings, domain-specific sitemap/canonical/OG URL and applicable privacy or business information before publishing. The site is not currently hosted or published.

## Interaction details
Click/tap any property photo for a full-window gallery. Use left/right buttons or keyboard arrows, swipe horizontally on a touch screen, or Escape to close. The mobile nav closes after selecting a link. Smooth scrolling and image reveal animations respect the browser's reduced-motion preference. Neutral chat/external-link symbols represent the WhatsApp/Airbnb actions; no unofficial platform logos are used.

## Quality checks and limitations
Rendered the single-file equivalent (the same HTML, CSS, JS and images inlined) in Chromium at CSS widths 1440, 1024, 820, 390 and 320. Checked image decoding, horizontal overflow, gallery open/next/keyboard/close, missing-contact notice and mobile menu. Test-fixture contact URL generation passed without opening any external destination. At 1440px, approximately 99.9% of pixels were identical to the approved full-page V2 screenshot; 390px hero was approximately 98.7% pixel-identical. Different browsers, screen sizes or font versions may produce minor differences. The runtime blocked direct file and localhost browser navigation, so the multi-file source was statically checked and its equivalent was rendered, rather than testing a deployed site. Live link destinations, external font loading, physical device swipe behaviour, independent accessibility and cross-browser testing are not verified. No trademark or licensing clearance is implied by the supplied asset library.
