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

## Product screenshot

Screenshots live in `public/screenshots/` as WebP files (phone screens 600px wide). Convert new PNGs to WebP before adding them to keep the page fast.

## Contact form

The form sends messages through [Web3Forms](https://web3forms.com). Put the access key in `WEB3FORMS_KEY` in `src/components/Contact.jsx`. While it is empty, the form opens the visitor's email app instead.
