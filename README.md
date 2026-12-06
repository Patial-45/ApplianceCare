# ApplianceCare 24x7 — Doorstep Home Appliance Repair (Tricity)

[![Live Website](https://img.shields.io/badge/Live%20Site-patial--45.github.io%2FApplianceCare-081D3A?style=for-the-badge&logo=githubpages&logoColor=F6E303)](https://patial-45.github.io/ApplianceCare/)
[![Stack](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20ES6%2B-F6E303?style=for-the-badge&labelColor=081D3A)](https://patial-45.github.io/ApplianceCare/)
[![Build](https://img.shields.io/badge/Build-Zero%20Dependencies-15803D?style=for-the-badge)](https://patial-45.github.io/ApplianceCare/)
[![Security](https://img.shields.io/badge/CSP-Hardened-081D3A?style=for-the-badge)](https://patial-45.github.io/ApplianceCare/)

> **Live Website:** [https://patial-45.github.io/ApplianceCare/](https://patial-45.github.io/ApplianceCare/) *(also linked in the repository About sidebar for one-click access)*

High-performance, conversion-focused, static web platform for **ApplianceCare 24x7** — doorstep home appliance diagnostics and repair across **Chandigarh, Mohali, Kharar, New Chandigarh, Kurali, Morinda, Panchkula, and Zirakpur**. Engineered in 2026 with zero runtime frameworks, WebP photography, inlined brand SVGs, strict Content Security Policy hardening, and instant WhatsApp + direct-dial conversion flows.

---

## Website Snapshots

| Hero & Appointment Booking (`#hero`) | 9 Appliance Repair Categories (`#services`) |
| :---: | :---: |
| ![ApplianceCare 24x7 Hero and Booking Form](docs/screenshots/hero-desktop.webp) | ![ApplianceCare 24x7 Nine Repair Services](docs/screenshots/services-desktop.webp) |
| **Hero CTA bar (`Schedule a Service`, `Call a Technician`, `WhatsApp`) & appointment card** | **WebP service cards for Washing Machine, Fridge, Microwave, AC, TV, Chimney, Geyser, RO & Vacuum** |

| Certified Multi-Brand Work & 27 Brands (`#brands`) | Tricity Coverage Map & Hubs (`#coverage`) |
| :---: | :---: |
| ![Certified Multi-Brand Repair and 27 Brand Logos](docs/screenshots/certified-brands-desktop.webp) | ![Tricity Service Coverage Map across 8 Locations](docs/screenshots/coverage-map-desktop.webp) |
| **4-pillar quality strip & 27 inlined SVG brand marks (including Sony & Voltas Beko)** | **8 Tricity city/sector hubs with custom coverage map & direct CTAs** |

---

## Tech Stack (2026 Static-First Architecture)

| Layer | Implementation Details |
| :--- | :--- |
| **Markup & Accessibility** | Semantic HTML5 ([`index.html`](index.html), [`privacy.html`](privacy.html)), skip-to-content link, `aria-expanded` drawer & FAQ controls, `role="img"` + `aria-label` on all 27 inline brand SVGs, responsive mobile sticky call/WhatsApp bar |
| **Styling & Design System** | Vanilla CSS3 ([`css/styles.css`](css/styles.css)) — CSS custom properties (`#081D3A` Deep Navy, `#F6E303` Electric Yellow, `#15803D` WCAG AA WhatsApp Green), CSS Grid/Flexbox, `@media (hover: hover)` interaction guards, and `prefers-reduced-motion` support |
| **Typography** | Preconnected Google Fonts (`Work Sans` `700;800;900` headings + `Urbanist` `400;500;600;700` body, trimmed non-italic weights) |
| **Client JavaScript** | Vanilla ES6+ ([`js/main.js`](js/main.js)) with zero third-party JS libraries — mobile drawer state, FAQ accordions, Indian mobile number validation (`/^[6-9]\d{9}$/`), DOM-safe toast feedback (`textContent`), and synchronous `window.open(..., 'noopener,noreferrer')` WhatsApp booking dispatch |
| **Performance Optimization** | Critical hero image preload (`assets/hero-bg.webp`, `fetchpriority="high"`), all service/about/map photos converted to WebP with explicit dimensions & `decoding="async"`, and 27 brand SVGs inlined directly inside `#brands` (0 extra HTTP logo requests) |
| **Security & Privacy** | Meta Content Security Policy (`default-src 'self'`, `script-src 'self'`, `connect-src 'none'`, `form-action 'self' https://api.whatsapp.com`), `referrer="strict-origin-when-cross-origin"`, zero inline `<script>`/`style=`, zero tracking cookies, dedicated [`privacy.html`](privacy.html) |
| **SEO & Rich Results** | `Schema.org` JSON-LD (`LocalBusiness` / `HomeAndConstructionBusiness` + `FAQPage`), Open Graph tags, local Geo meta tags (`IN-CH`), [`robots.txt`](robots.txt), and [`sitemap.xml`](sitemap.xml) |
| **Hosting & CI/CD** | Static deployment on **GitHub Pages** directly from `main` branch root (`/`) |

---

## Services, Brands & Service Coverage

### 9 Core Repair Categories
1. **Washing Machine Repair** — Front-load, top-load, semi-automatic drum, inlet valve, motor & spin fixes
2. **Fridge Repair** — Single/double-door & side-by-side cooling loss, compressor & thermostat repair, gas refill
3. **Microwave Oven Repair** — Convection/grill/solo heating faults, magnetron, HV diode & touch panel repair
4. **AC Repair & Gas Refill** — Split/window jet servicing, nitrogen leak test & refrigerant refill, inverter PCB faults
5. **LED / LCD TV Repair** — Backlight strips, power/mainboard IC servicing for Smart, Android & 4K UHD TVs
6. **Kitchen Chimney Repair** — Deep filter degreasing, suction motor servicing & touch/push control fixes
7. **Geyser / Water Heater Repair** — Heating element, thermostat cut-out, tank leakage & gas geyser repair
8. **RO Water Purifier Repair** — Sediment/carbon/RO membrane filter change, booster pump & TDS balancing
9. **Vacuum Cleaner Repair** — Suction restoration, carbon brush service, motor cooling & HEPA filter service

### Certified Workmanship Pillars (`#brands`)
- **Certified Workmanship** — Background-verified, multi-brand trained technicians
- **100% Genuine OEM Spares** — Sealed factory-compatible parts & inverter PCBs
- **Up to 90-Day Warranty** — Service invoice & parts guarantee on repairs
- **Upfront Diagnostic Estimate** — Transparent inspection quote before work begins

### 27 Supported Brands
`LG` · `Samsung` · `Whirlpool` · `Bosch` · `IFB` · `Godrej` · `Haier` · `Panasonic` · `Electrolux` · `Kelvinator` · `Sony` · `Voltas Beko` · `Daikin` · `Blue Star` · `Hitachi` · `Faber` · `Glen` · `Elica` · `Hindware` · `Kent RO` · `Aquaguard` · `Havells` · `Crompton` · `Bajaj` · `AO Smith` · `Dyson` · `Philips`

### Tricity Coverage Areas
`Chandigarh` · `Mohali` · `Kharar` · `New Chandigarh` · `Kurali` · `Morinda` · `Panchkula` · `Zirakpur`

---

## Repository Structure

```text
ApplianceCare/
├── index.html                  # Primary landing page (Semantic HTML5, CSP meta, Schema.org JSON-LD, 27 inlined brand SVGs)
├── privacy.html                # Privacy policy page (static WhatsApp inquiry handling notice)
├── robots.txt                  # Search crawler rules pointing to sitemap.xml
├── sitemap.xml                 # Canonical XML sitemap for GitHub Pages URL
├── .gitignore                  # Ignores reference archives, temp Python scripts & OS/editor artifacts
├── README.md                   # Project documentation, live link & website snapshots
├── css/
│   └── styles.css              # Design tokens, responsive grids, cert strip, animations & reduced-motion rules
├── js/
│   └── main.js                 # Mobile menu, FAQ accordion, phone validation, WhatsApp dispatch & toast UI
├── docs/
│   └── screenshots/            # Optimized WebP snapshots showcased in README.md
│       ├── hero-desktop.webp
│       ├── services-desktop.webp
│       ├── certified-brands-desktop.webp
│       └── coverage-map-desktop.webp
└── assets/
    ├── favicon.svg             # Brand favicon & repair emblem
    ├── hero-bg.webp            # Preloaded hero backdrop
    ├── cta-bg.webp             # Mid-page CTA backdrop
    ├── ac-technician-photo.webp
    ├── technicians-hero.webp
    ├── handyman-graphic.webp   # Updated 8-location Tricity service area map
    ├── service-photo-*.webp    # Optimized WebP photos across service cards
    └── brands/                 # 27 source brand SVG wordmarks (AO Smith through Whirlpool, incl. Sony & Voltas Beko)
```

---

## Local Preview & Deployment

### Run Locally
No build tool, bundler, or `node_modules` installation is required. Serve the repository root over any static HTTP server:

```bash
# Using Python 3 (built into Windows/macOS/Linux)
python -m http.server 3000
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### Deployment & Visibility Notes (GitHub Pages)
- **Active Deployment**: GitHub Pages publishes automatically from `main` (`/`) to **[https://patial-45.github.io/ApplianceCare/](https://patial-45.github.io/ApplianceCare/)**.
- **Repository Visibility**: On **GitHub Free**, GitHub Pages requires the repository to remain **Public**. Switching to a **Private** repository requires either **GitHub Pro / Team / Enterprise** or deploying the static output through **Vercel**, **Netlify**, or **Cloudflare Pages** connected to a private repo.

---

## Business Contact & Disclaimer

- **Service Name**: ApplianceCare 24x7
- **Helpline & WhatsApp**: `+91 78886 99566` (`7888699566`)
- **Service Hub**: SCO 45-46, Sector 34-A, Chandigarh 160022 (Doorstep service across Tricity)
- **Hours**: Open 24/7 — 45–60 min doorstep response

> **Disclaimer:** ApplianceCare 24x7 is an independent multi-brand home appliance service and repair provider. All brand names and logos remain trademarks of their respective owners and are displayed strictly for product compatibility identification.
