# -WASHIM-RAJA-weds-Rifana-Parveen

Digital Nikkah invitation (groom's side) for **M. Ahamed Washim Raja** & **A. Rifana Parveen**
— Sunday, 24 January 2027 · 11:00 AM – 12:00 PM · Sangamam Marriage Hall, Podanur, Coimbatore.

## Run locally

```bash
npm run dev
```

Then open http://localhost:5173. No dependencies to install — it is a static site served by `serve.js`.

## Edit the details

All names, dates, venue, RSVP number and wording live in [`js/config.js`](js/config.js).
Set `hostSide` to `"groom"` or `"bride"` to choose whose name comes first.

## Structure

- `index.html` – page markup (7 illustrated sections, one continuous scroll)
- `css/style.css`, `css/fonts.css` – styling and self-hosted fonts
- `js/main.js` – calendar, countdown, RSVP via WhatsApp, add-to-calendar, music, petals, smooth scrolling
- `assets/` – images, fonts and background nasheed

## Publish (GitHub Pages)

Settings → Pages → Deploy from branch → `main` / root. The invitation will be live at
`https://<username>.github.io/-WASHIM-RAJA-weds-Rifana-Parveen/`.
