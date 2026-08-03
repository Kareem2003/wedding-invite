# Wedding Invitation Website — Template

A bilingual (Arabic / English) wedding invitation website built with React + Vite.
Classic burgundy & gold design with a live countdown, event schedule, dress code,
RSVP form, and map — styled with hand-drawn torn-paper section dividers.

## Quick start

```bash
npm install
npm run dev       # local preview at http://localhost:5173
npm run build     # production build → outputs to dist/
npm run preview   # preview the production build locally
```

## Customizing for a new couple

Everything content-related lives in **`src/siteConfig.js`** — edit that one file
to reuse this template for a different couple. It includes both the Arabic and
English text side by side, so update both when you change something.

You need to set three things before going live:

1. **Wedding date** — `weddingDateISO` (drives the live countdown)
2. **RSVP form** — `formEndpoint`. Sign up free at [formspree.io](https://formspree.io),
   create a form, and paste its endpoint URL here. Submitted RSVPs will arrive by email.
3. **Map** — `mapEmbedSrc`. In Google Maps: search the venue → Share → Embed a map →
   copy the `src="..."` URL from the iframe code and paste it here.

Everything else (names, date label, schedule items, dress-code colors, contact
name/phone, gift note, footer text) is plain text in the same file.

## Structure

```
src/
  siteConfig.js        ← edit this to re-brand the site
  App.jsx               assembles all sections + language toggle
  components/
    Hero, Welcome, CountdownSection, Schedule, DressCode,
    Details, RSVPForm, MapSection, Footer, LangToggle
    Ornaments.jsx       hand-drawn SVG decorations (roses, arch, frames, wax seal)
    TornEdge.jsx         reusable torn-paper section divider
  styles/
    tokens.css           color/type/spacing design tokens
    app.css               all component styles (responsive + RTL-aware)
```

## Notes

- Language toggle switches both the text and the page direction (RTL for Arabic,
  LTR for English) automatically.
- All decorative graphics (arch, roses, frames, wax seal) are hand-drawn SVG, so
  the site has no external image dependencies and stays fast to load.
- Fonts (Cormorant Garamond / EB Garamond for English, Amiri / Cairo for Arabic)
  load from Google Fonts via a `<link>` in `index.html`.
- Deploy anywhere that serves a static site: Vercel, Netlify, GitHub Pages, etc.
  Just run `npm run build` and upload the `dist/` folder.
