# Escodic

Company website for Escodic, built with React and Vite.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The production files are written to `dist/`.

## Screenshots

Screenshots live in `public/screenshots/` as WebP files (phone screens 600px wide). Convert new PNGs to WebP before adding them to keep the page fast.

## Contact form

The form sends messages through [Web3Forms](https://web3forms.com). Put the access key in `WEB3FORMS_KEY` in `src/components/Contact.jsx`. While it is empty, the form opens the visitor's email app instead.

## Pages

Every page is listed in `src/routes.jsx` (home, one page per service, one per product, privacy policy).
`npm run build` pre-renders each route to its own `index.html` with its own title, description and
canonical URL, and also writes `404.html` and `sitemap.xml`. To add a page, add a route there.
Service and product content lives in `src/data/`.

## Booking button

Set `BOOKING_URL` in `src/config.js` to a Calendly or Cal.com link to show "Book a free call"
buttons in the hero, the contact section and at the bottom of every service and product page.
While it is empty, the buttons are hidden.
