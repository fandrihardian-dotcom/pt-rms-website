# AGENTS.md

## Project Overview

Static company profile website for **PT. Reka Multy Solution** (Industrial Supply & General Trading) hosted at `rekamultysolution.com`. No build framework — plain HTML + Tailwind CSS + vanilla JavaScript.

## Build Commands

```bash
npm run build      # Compile Tailwind CSS (minified)
npm run watch      # Compile with file watching
npm run dev        # Compile once (non-minified)
```

**Important:** Edit styles in `src/input.css`, NOT `css/style.css` (compiled output). After editing `src/input.css`, run `npm run build` to regenerate `css/style.css`.

## File Structure

- `index.html`, `about.html`, `layanan.html`, `produk.html`, `kontak.html` — page templates
- `src/input.css` — source styles (Tailwind directives + custom CSS)
- `css/style.css` — compiled output (do not edit directly)
- `js/script.js` — single JS file with navbar, mobile menu, form validation, WhatsApp float
- `assets/` — images (PNG, JPG, WebP); `assets/produk/` and `assets/produk new/` for product images

## Conventions

- Language: Indonesian (`lang="id"` in HTML)
- Tailwind custom colors: `navy`, `primary`, `accent`, `off-white`, `card`, `text-dark`, `border-light` (see `tailwind.config.js`)
- Fonts: Inter (body), Plus Jakarta Sans (headings)
- External CDNs: Font Awesome 6.5.1, AOS (animations), Google Fonts
- No CSS preprocessor, no bundler, no test framework, no linting configured

## Gotchas

- `css/style.css` is gitignored? Check before committing — if not, ensure `npm run build` runs before commits touching styles.
- Product images exist in two directories (`assets/produk/` and `assets/produk new/`) — check which is current when adding/modifying product references.
- All pages share the same navbar/footer HTML (manually duplicated, not templated). Updating nav requires editing every HTML file.
