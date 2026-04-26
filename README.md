# Palo Alto luxury hospitality prototype

This package is a polished front-end prototype for the Palo Alto brand: a cinematic, conversion-first luxury hospitality homepage built in plain HTML, CSS, and vanilla JavaScript.

## Files

- `index.html` — page structure
- `styles.css` — all layout, color, typography, and motion
- `script.js` — editable content, tabs, theme toggle, carousels, modal logic
- `assets/*` — user-supplied brand imagery, crops, and extracted logo files

## What is in the prototype

- immersive hero poster with **After dark / Sunrise** mode switch
- overlapping direct-booking shelf with dates, guests, and stay style
- editorial introduction with brand essence and proof cards
- tabbed stay section for suites, rooms, and buyout pathways
- experience carousel
- design-principle cards
- interactive journey planner
- direct-booking / mobile reservation showcase
- spirit-of-the-place section with palette and tone
- final reservation CTA and modal inquiry flow

## Edit content quickly

Most editable content lives in the `siteData` object at the top of `script.js`.

You can update:

- navigation labels
- hero booking benefits
- essence bullets
- stay tabs and card copy
- experiences
- principles
- journey planner options
- palette chips
- footer links
- day / night image assignments

## Recommended next production steps

1. Replace concept copy with final inventory, dining, and experience details.
2. Connect the booking modal and quick-booking form to your booking engine or CRM.
3. Swap placeholder email / contact details.
4. Add final room photography once available.
5. Split the prototype into production routes such as:
   - home
   - suites
   - experiences
   - dining
   - reserve

## Run locally

Open `index.html` directly in a browser, or serve the folder with any static server.

Example:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Notes

- All imagery in `assets/` comes from the user-supplied Palo Alto brand boards and derived crops in this workspace.
- The reservation flow is front-end only in this prototype.
- The code is clean-room original and intended as a design prototype / starting point for a production build.
