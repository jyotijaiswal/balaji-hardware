# Balaji Hardware — Business Website

A React + TypeScript site for Balaji Hardware, a hardware and plumbing
supplies shop on M.G Road, Jaigaon, built from the shop's existing listing at
jaigaonpage.in.

## Design direction

- **Palette:** warm warehouse-paper background (`#EFEAE0`), near-black ink
  (`#24211C`), an oxide-rust primary (`#A8451F`) that nods to the shop's own
  steel stock, and a muted galvanized-teal accent (`#4B6E72`).
- **Type:** Oswald (condensed, uppercase, signage-like) for headings, Work
  Sans for body copy, IBM Plex Mono for labels, hours, and phone numbers —
  a nod to price-tag and stencil lettering you'd see in the shop itself.
- **Signature element:** a corrugated-sheet wave pattern used as a subtle
  background texture in the hero — a literal echo of the steel sheets the
  shop sells, instead of a generic gradient.

## Real business data used

Pulled directly from the shop's listing page:
- Address: M.G Road, Jaigaon, Alipurduar, West Bengal
- Phone: 98001 48407
- Hours: 9:00 AM – 6:00 PM, seven days a week
- Categories: Hardware, Plumbing
- Google Maps coordinates for the embedded map and directions link
- Three shop photos (hotlinked from the original listing — see note below)

Everything else (section copy, product-category descriptions) is written
copy, not sourced facts — review and adjust before publishing.

**Note on images:** the shop photos are currently loaded directly from
`jaigaonpage.in`. For a real deployment, download copies of these images
and host them yourself (e.g. in `public/images/`) rather than hotlinking.

## Getting started

This project wasn't built with internet access, so dependencies aren't
installed yet. On your machine, with Node 18+ installed:

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    Nav.tsx / .css
    Hero.tsx / .css
    CorrugatedPattern.tsx   ← signature background motif
    TrustBar.tsx / .css
    Products.tsx / .css
    About.tsx / .css
    Location.tsx / .css     ← map, address, phone, hours table
    CTA.tsx / .css
    Footer.tsx / .css
  App.tsx
  index.css                 ← design tokens (colors, type, spacing)
  main.tsx
```
