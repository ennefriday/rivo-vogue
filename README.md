<div align="center">

# Rivo Vogue

**Bridals and Stitches · Ughelli, Delta State**

The website for a bridal and fashion house in Ughelli, Nigeria.

[**Visit the live site →**](https://rivo-vogue.vercel.app)

<a href="https://rivo-vogue.vercel.app"><img src="docs/screenshots/home.jpg" width="100%" alt="Rivo Vogue home page: a bride in a ruffled gown with the headline Your Destination for Bridal Wear and Bespoke Fashion in Delta State."></a>

</div>

## About the site

Rivo Vogue sells and rents wedding gowns, styles brides, makes asoebi and bespoke outfits, sells designer bags, shoes and perfumes, and runs a fashion academy. The site brings all of that into one place. Visitors can browse each service and its packages, shop the boutique, and book a fitting or order through WhatsApp.

<table>
  <tr>
    <td width="33%"><img src="docs/screenshots/services.jpg" alt="Services page with the headline Crafting Elegance, One Stitch at a Time."></td>
    <td width="33%"><img src="docs/screenshots/wedding-gowns.jpg" alt="Wedding Gowns Sales and Rentals service page."></td>
    <td width="33%"><img src="docs/screenshots/store.jpg" alt="Store page with the headline Shop Our Collection and a row of new arrivals."></td>
  </tr>
  <tr>
    <td align="center"><sub>Services</sub></td>
    <td align="center"><sub>A service page</sub></td>
    <td align="center"><sub>The boutique</sub></td>
  </tr>
</table>

## Pages

| Page | What's on it |
|---|---|
| **Home** | Hero, services, portfolio with a lightbox, testimonials, a store teaser and who the house is for |
| **About** | The founder, the story, values, vision and mission, and a workshop gallery |
| **Services** | Seven services, each with its own page: process steps, packages, gallery and FAQ |
| **Store** | 22 products across dresses, bags, shoes, perfumes and accessories, with filters, product pages and a section on ordering from abroad |
| **Contact** | Contact details, an embedded map of the shop and an FAQ |

The seven services are wedding gown sales and rentals, bridal accessories and styling, asoebi, custom tailoring, designer bags and shoes, luxury perfumes, and the fashion academy.

A WhatsApp button floats on every page, so a visitor is always one tap from the shop.

## Built with

<p>
  <img src="https://img.shields.io/badge/Next.js_16-000000?style=flat&logo=nextdotjs&logoColor=white" alt="Next.js 16">
  <img src="https://img.shields.io/badge/React_19-20232A?style=flat&logo=react&logoColor=61DAFB" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS_4-0B1120?style=flat&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white" alt="Vercel">
</p>

- **Next.js App Router** with the React Compiler switched on.
- **Static pages for every service and product.** `generateStaticParams` builds them ahead of time, and `generateMetadata` gives each its own title and description for search.
- **Motion in plain CSS**, with no animation library: a stitched-seam logo opening, scroll-linked effects, scroll reveals, and photos that travel between pages using React's `ViewTransition`.
- **Fraunces and Public Sans** through `next/font`, with sizes that scale smoothly between phone and desktop.
- **Accessibility:** a skip link, visible focus states, and a static fallback for anyone who has reduced motion turned on.
- **Content lives in plain TypeScript files** in `src/lib`, so services, products and copy can change without touching the components.

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the production site |
| `npm run start` | Serves the production build |
| `npm run lint` | Runs ESLint |

## Project structure

```text
src/
├── app/(site)/          pages: home, about, services/[slug], store/[slug], contact
├── components/
│   ├── ui/              shared pieces: headline reveals, photos, carousel, process, FAQ
│   ├── home/            hero, portfolio, testimonials, store teaser
│   ├── about/           founder, story, values, gallery
│   ├── services/        service pages, packages, process, FAQ
│   ├── store/           product grid, filters, gallery, product details
│   ├── contact/         contact layout, map, FAQ
│   └── layout/          navbar, footer, WhatsApp button
└── lib/                 site content: services, products, home and about copy
public/                  images for gowns, services, store and portfolio
PRODUCT.md               the full design and page specification
```

[PRODUCT.md](PRODUCT.md) has the design system behind the site: an ivory, charcoal, rose and gold palette, the type scale, spacing, motion rules and the plan for every page.

## Credits

Designed and built by [Emmanuel Enne](https://github.com/ennefriday). Photos, products and brand belong to Rivo Vogue.
