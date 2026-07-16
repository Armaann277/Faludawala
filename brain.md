# Mr. Faludawala — Project Brain

## Brand
- Name: Mr. Faludawala (official spelling — see spelling note)
- Category: Premium pure-veg falooda & ice cream
- Launched: January 2026
- WhatsApp: +91 99877 39992
- Instagram: instagram.com/mr.faludawala
- YouTube: youtube.com/@mr.faludawala
- Maps: https://share.google/ODrOjBqaqWqP1yvXd

## Tech Stack
React + Vite + React Router, plain JSX, CSS Modules + CSS variables, Framer Motion, lucide-react. No TypeScript. No Tailwind.

## Design Tokens
### 5.1 Base Brand Palette
| Token | Hex | Use |
|---|---|---|
| `--color-burgundy` | `#7A1F3D` | Primary brand color — nav, headings, primary buttons |
| `--color-saffron-gold` | `#C9A227` | Secondary/accent — borders, dividers, icon accents, "Royal" motifs |
| `--color-ivory` | `#FBF4E8` | Base light background |
| `--color-espresso` | `#2B1B14` | Primary text on light backgrounds |
| `--color-rose-pink` | `#E8899E` | CTA hover states, highlight accents |
| `--color-white` | `#FFFFFF` | Cards, contrast surfaces |

### 5.2 Flavor Color Map
| Falooda | Hex | Notes |
|---|---|---|
| Classic Falooda (Rose & Saffron) | `#E39CB3` | rose blush |
| Royal Rose Falooda | `#8E2A48` | deep rose/maroon |
| Paan Gulkand Special | `#8FAE6B` | betel green |
| Kesar Badam Special | `#D9A441` | saffron gold |
| Kesar Pista Special | `#B7C285` | pistachio |
| Sitafal Special | `#EDE0C8` | custard cream |
| Strawberry Special | `#E4536B` | strawberry pink |
| Belgian Choco Blast | `#3B2418` | espresso brown |
| Classic Chocolate | `#4A2E20` | cocoa brown |
| Tender Coconut Cloud | `#FAF6EF` | coconut white |
| Crunchy Oreo | `#5E4A3D` | mocha grey-brown |
| Lotus Biscoff Magic | `#C08A45` | caramel amber |
| Black Currant Blast | `#5B2A6E` | deep plum |
| Dry Fruits Maharaja | `#C9A227` | antique gold |
| Loaded Mango | `#F0932B` | mango orange |

Fonts: Playfair Display (headings), Poppins (body)

## Signature Scroll-based flavor color-transition system — implementation lives in `src/hooks/useScrollColorTheme.js` and `src/components/shared/ScrollColorSection.jsx`. [Note current status: fully implemented]

## Folder Structure
```
mr-faluda-final/
├── public/
│   ├── favicon.ico                 // TODO(client): needs a clean logo mark
│   └── og-image.png                // use 2.PNG (tub hero shot) as source
├── src/
│   ├── assets/
│   │   ├── 2.PNG ... 18.PNG        // ALREADY PRESENT
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── WhatsAppFloatButton.jsx
│   │   ├── home/
│   │   │   ├── Hero.jsx
│   │   │   ├── SignatureStrip.jsx
│   │   │   ├── BrandStory.jsx
│   │   │   ├── FlavorColorShowcase.jsx
│   │   │   └── InstagramGallery.jsx
│   │   ├── menu/
│   │   │   ├── MenuCategoryTabs.jsx
│   │   │   ├── FlavorCard.jsx
│   │   │   └── IceCreamScoopBanner.jsx
│   │   └── shared/
│   │       ├── SectionHeading.jsx
│   │       ├── ScrollColorSection.jsx
│   │       └── AnimatedCounter.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Menu.jsx
│   │   ├── About.jsx
│   │   ├── Gallery.jsx
│   │   └── Contact.jsx
│   ├── data/
│   │   └── menuData.js
│   ├── hooks/
│   │   ├── useScrollReveal.js
│   │   ├── useCounter.js
│   │   └── useScrollColorTheme.js
│   ├── styles/
│   │   ├── globals.css
│   │   └── variables.css
│   ├── App.jsx
│   ├── main.jsx
│   └── router.jsx
├── brain.md
├── package.json
├── vite.config.js
└── README.md
```

## Pages & Routes
- / → Home — [completed]
- /menu → Menu — [completed]
- /about → About — [completed]
- /gallery → Gallery — [completed]
- /contact → Contact — [completed]

## Component Inventory
- `src/components/layout/Navbar.jsx` — sticky navigation bar with typographic logo, mobile drawer and WhatsApp CTA — [completed]
- `src/components/layout/Footer.jsx` — multi-column brand footer with social links and client TODO placeholders — [completed]
- `src/components/layout/WhatsAppFloatButton.jsx` — floating corner WhatsApp action button — [completed]
- `src/components/home/Hero.jsx` — premium split layout landing hero with image entry reveals — [completed]
- `src/components/home/SignatureStrip.jsx` — horizontal statistical showcase utilizing animated counters — [completed]
- `src/components/home/FlavorColorShowcase.jsx` — scroll color-transition engine driving curated flavor rows — [completed]
- `src/components/home/BrandStory.jsx` — visual teaser for the brand story linking to details — [completed]
- `src/components/home/InstagramGallery.jsx` — instagram mock card grid with icon overlay reveals — [completed]
- `src/components/menu/MenuCategoryTabs.jsx` — sticky scroll indicators triggering smooth section offsets — [completed]
- `src/components/menu/FlavorCard.jsx` — grid item card with leaf badges, custom contrast modes, and empty price placeholders — [completed]
- `src/components/menu/IceCreamScoopBanner.jsx` — dedicated marketing callout for vegetarian scoop range — [completed]
- `src/components/shared/SectionHeading.jsx` — heading block styling title/eyebrow/royal lines — [completed]
- `src/components/shared/ScrollColorSection.jsx` — scroll viewport container binding color data attributes — [completed]
- `src/components/shared/AnimatedCounter.jsx` — viewport entry listener starting numerical increments — [completed]

## Asset Manifest
| File | Content | Primary Usage | Wired In |
|---|---|---|---|
| `2.PNG` | Mr. Faludawala Premium Ice Cream Scoop tub | Home hero secondary / Menu Ice Cream Scoops / OG image source | [x] |
| `3.PNG` | The Classic Falooda — Rose & Saffron Milkshake | Menu card + Home showcase | [x] |
| `4.PNG` | The Paan Gulkand Special Falooda | Menu card | [x] |
| `5.PNG` | The Kesar Badam Special Falooda | Menu card | [x] |
| `6.PNG` | The Kesar Pista Special Falooda | Menu card | [x] |
| `7.PNG` | The Sitafal Special Falooda | Menu card | [x] |
| `8.PNG` | The Strawberry Special Falooda | Menu card + Home showcase | [x] |
| `9.PNG` | The Belgian Choco Blast Falooda | Menu card | [x] |
| `10.PNG` | The Tender Coconut Cloud Falooda | Menu card | [x] |
| `11.PNG` | The Crunchy Oreo Falooda | Menu card | [x] |
| `12.PNG` | The Lotus Biscoff Magic Falooda | Menu card | [x] |
| `13.PNG` | The Classic Chocolate Falooda | Menu card | [x] |
| `14.PNG` | The Black Currant Blast Falooda | Menu card | [x] |
| `15.PNG` | The Dry Fruits Maharaja Falooda | Menu card + Home showcase | [x] |
| `16.PNG` | The Royal Rose Falooda | Menu card + Home showcase (hero-worthy shot) | [x] |
| `17.PNG` | The Loaded Mango Falooda | Menu card + Home showcase | [x] |
| `18.PNG` | Additional product/ingredients lifestyle shot | Gallery / About | [x] |

## Menu Data Source of Truth
Content lives in `src/data/menuData.js`. Do not duplicate copy elsewhere — import from this file.

## Known TODOs for Client
- Exact street address text for Contact page/footer
- Real vector logo file (currently using typographic logotype)
- Confirm content of 18.PNG and place appropriately

## Build Log
- 2026-07-16: Created brain.md, task.md, and approved implementation plan.
- 2026-07-16: Installed project dependencies, configured base brand design, structured layouts (Navbar/Footer/FloatBtn), implemented scroll color hooks, completed full Home/Menu pages, finished About/Gallery/Contact pages, solved missing lucide exports using inline SVGs, and successfully passed production bundle compiling.

