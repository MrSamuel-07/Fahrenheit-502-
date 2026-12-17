# Fahrenheit 502 — Heating & Cooling Website Concept

A responsive HVAC website concept for **Fahrenheit 502 Heating & Cooling**, based in Taylorsville, Kentucky. The page presents service options and a direct path for visitors to contact the business.

## Highlights

- Heating and cooling service information with a featured offer section
- Booking/contact and FAQ interactions
- Mobile-friendly navigation and responsive page sections
- Site content organized in `src/data/hvacData.ts`

This repository is the marketing-site UI, not a service dispatch or scheduling system. Confirm offers, service coverage, licensing statements, business details, and contact links before publishing.

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Create a production build with `npm run build`; preview it with `npm run preview`.

## Project map

- `src/data/hvacData.ts` — service and site content
- `src/components/` — hero, service, booking, FAQ, and footer sections
- `src/index.css` — styling

Runtime variables are listed in `.env.example`. Never commit actual API keys or secrets.