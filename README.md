# bassemhachani.github.io

Personal portfolio of Bassem Hachani: video producer, filmmaker and digital content specialist.
Live at https://bassemhachani.github.io

Plain static site for GitHub Pages (no build step, no framework):

- `index.html`: page structure, SEO and Open Graph metadata, Person structured data
- `assets/css/site.css`: design (palette #111318 / #191B20 / #F4F0E8 / #A1A1AA / #D6AE79, Space Grotesk + Manrope, Cairo for Arabic)
- `assets/js/i18n.js`: all text in English, French, Arabic and Turkish (`?lang=fr|ar|tr`)
- `assets/js/data.js`: portfolio projects (YouTube IDs), categories, showreel and CV links
- `assets/js/app.js`: rendering, language switch, filters, project modal, video
- `assets/cv/`: downloadable CV · `assets/img/`: portrait, social preview image, favicon

To add a project: add a row to `RAW` in `assets/js/data.js` and its translated description to `DESC` in `assets/js/i18n.js`.

## Updating content

After editing `assets/js/data.js` or `assets/js/i18n.js`, run `node tools/prerender.mjs .` so the English career, client lists and about text are also written into `index.html` (for search engines and link previews).
