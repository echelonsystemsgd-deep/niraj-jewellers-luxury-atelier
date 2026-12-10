# Niraj Jewellers Ltd - Flagship Luxury Atelier

[![Next.js 15](https://img.shields.io/badge/Next.js-15.5-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.3-blue?style=flat&logo=react)](https://react.dev/)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5.7-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS 3](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%26%20Storage-3ECF8E?style=flat&logo=supabase)](https://supabase.com/)
[![License: Proprietary](https://img.shields.io/badge/License-Proprietary-gold?style=flat)](LICENSE)

Official digital atelier, live showroom vault, and client enquiry platform for **Niraj Jewellers Ltd**, master goldsmiths, bespoke South Asian bridal atelier, and bullion wholesalers established at **136 Uxbridge Road, Hayes, Middlesex, UB4 0JH, UK** since **1984**.

---

## 1. Brand Overview & Heritage

* **Legal Entity:** Niraj Jewellers Ltd (Registered in England & Wales)
* **Company Registration Number:** `05074588`
* **UK VAT Number:** `GB 674 7451 05` (VAT No: `674745105`)
* **Established:** 1984 (Generational Bespoke Goldsmithing & Precious Metal Wholesaling)
* **Flagship Showroom & Workshop:** 136 Uxbridge Road, Hayes, Middlesex, UB4 0JH, Greater London
* **Showroom Landline:** `020 8573 9323` / `+44 20 8573 9323`
* **Workshop Mobile & WhatsApp:** `07955 565137` / `+44 7955 565137`
* **Official Email:** `nirajjewellersuk@gmail.com`
* **Canonical Domain:** `https://www.niraj-jewellers.co.uk`
* **Official Facebook:** `https://www.facebook.com/p/Niraj-Jewellers-Ltd-100063525010609/`
* **Assay Office Accreditation:** London Assay Office Leopard's Head Hallmarked (`916` 22ct / `750` 18ct / `999` 24ct Fine Gold)
* **Showroom Access Policy:** **No appointment required.** Walk-in consultations, jewellery viewings, on-site bench repairs, and bullion transactions are welcomed during opening hours.
* **Official Opening Hours:**
  - **Monday:** 12:00 - 17:00
  - **Tuesday - Saturday:** 11:00 - 17:30
  - **Sunday:** Closed (Open select festive Sundays prior to Diwali, Karva Chauth & Christmas)
* **Google Business Profile:** [https://share.google/UzzobueZI6BXs8GZQ](https://share.google/UzzobueZI6BXs8GZQ)

---

## 2. Architectural Design System & Brand Craft

Built around a restrained, architectural luxury aesthetic tailored for a 42-year London goldsmith house:

### 2.1 Approved Colour Tokens (`tailwind.config.ts`)
* **Warm Ivory (`#FAF9F5` / `#FAF7F2`):** Primary editorial canvas and showroom vitrine backdrop.
* **Cream (`#F6F1E9`):** Soft warm surface tint for alternating sections.
* **Hairline Stone (`#E7E2DA` / `#E8DCC8`):** Crisp architectural border dividers.
* **Atelier Gold (`#C6A75E` / `#8C6212`):** Metallic gold accents, small-caps eyebrows, and hairline details.
* **Navy (`#1F2A44`):** Regal dark accent token.
* **Charcoal Slate (`#141416` / `#4A4A52`):** High-contrast editorial typography meeting **WCAG 2.2 AA** standards.
* **WhatsApp Green (`#25D366`):** Direct atelier WhatsApp Concierge CTAs.

### 2.2 Typography & Anti-Vibecoding Discipline
* **Cormorant Garamond / Editorial Serif:** Primary display and section headings (`h1`, `h2`, `h3`).
* **Plus Jakarta Sans / Clean Sans-Serif:** Body copy, UI labels, specifications, and letter-spaced uppercase eyebrows (`tracking-[0.2em]`). Zero `font-mono` dashboard clutter.
* **Unified Corner Geometry (`rounded-none`):** Consistent sharp architectural edges across all cards, buttons, inputs, accordions, and modals across every route (circles reserved strictly for avatar initials and hallmark motifs).
* **Typographic Restraint:** Zero floating decorative icons in eyebrows, zero bracketed technical counters, and native-style Google Review cards in a smooth pause-on-hover dual-row carousel.
* **Fixed Navigation & Instant Scroll Restoration:** Pinned fixed header (`AtelierNavbar.tsx`) across all routes, direct mobile landline tap button, and instant top-of-page scroll reset on navigation (`ScrollRestorationHandler.tsx`).
* **Mobile Ergonomics:** Verified `0px` horizontal overflow on 390px viewports, modal background scroll locking, and `16px` (`text-base`) inputs to prevent iOS Safari auto-zoom.

---

## 3. Live Showroom Vault, Cloud Storage & Admin Platform

### 3.1 Supabase Postgres & Cloud Storage
* **Live Database Persistence (`lib/db/index.ts`, `lib/db/vault-store.ts`):** Showroom pieces, edits, deletions, and client enquiries persist directly to Supabase Postgres for Vercel serverless deployment.
* **Supabase Cloud Storage Media:** All product photography and video reels are hosted on Supabase Cloud Storage (migrated out of local `public/Products`), with Content-Security-Policy (`img-src`, `media-src`, `connect-src`) and Next.js `remotePatterns` configured for `https://*.supabase.co` in `next.config.ts`.
* **Direct Signed-URL Uploads (`app/api/admin/upload/route.ts`):** Supports direct-to-Supabase signed URL uploads up to **50MB** across photo and video formats (`jpg`, `png`, `webp`, `heic`, `avif`, `mp4`, `mov`, `webm`, etc.), bypassing Vercel's 4.5MB serverless request body limit.

### 3.2 Homepage & Collections Vault
* **Pinned Signature Showcase (`components/atelier/ProductGrid.tsx`):** Permanently showcases 3 flagship 22ct gold pieces on the homepage (Handmade Bridal Necklace Set, Ball Screw-Fitted Kangan, and Men's Diamond Cut Kara) with direct link to the complete vault.
* **Dynamic Category Tabs (`/collections`):** Live-counted category filters (including Karas, Kangans, Bangles & Sets, Earrings, Bridal, Rings, Gemstones, and more) synced directly to the live vault inventory.
* **Showroom Dossier Modal (`ShowroomDossierModal.tsx`):** Multi-angle image gallery with framing & zoom support, video reel playback, direct WhatsApp enquiry prefill, and locked background scroll.

### 3.3 Atelier Admin Dashboard (`/admin`)
* **Vault Management (`/admin`, `/admin/pieces/new`, `/admin/pieces/[id]`):** Live sidebar piece count, streamlined piece creation & editing, multi-angle photo/video uploads, and permanent deletion.
* **Client Enquiries Dashboard (`/admin/leads`):** Captures leads from the on-site consultation and contact forms with one-click WhatsApp Concierge follow-up.
* **Atelier Controls:** Dedicated views for homepage curation (`/admin/homepage`), media library (`/admin/media`), reviews (`/admin/reviews`), showroom settings (`/admin/showroom`), and operator help (`/admin/help`).

---

## 4. Multi-Page Architecture & Route Inventory

### Public Routes
| Route | Scope |
| :--- | :--- |
| **`/`** | Flagship Atelier Home: Hero, 3 pinned signature 22ct gold pieces, provenance & unboxing, same-day bench repairs, dual-row Google reviews carousel, Hayes legacy manifesto, on-site consultation form, and showroom logistics. |
| **`/collections`** | Complete live Showroom Vault with dynamic live-count category tabs, search, multi-angle photos, video reels, and Showroom Dossier modals. |
| **`/atelier`** | Digital Flagship Atelier experience with curated showcase, repairs, and direct WhatsApp Concierge. |
| **`/about`** | 42-year Hayes goldsmith heritage since 1984, workshop ethics, and London Assay accreditation. |
| **`/bespoke`** | Bespoke 3D CAD design commissions, loose diamond sourcing, and interactive estimate calculator. |
| **`/repairs`** | Same-day in-house bench repairs on Uxbridge Road (laser soldering, ring resizing, claw retipping, ultrasonic steam cleaning). |
| **`/gold-rates`** | Live bullion reference rates (24ct, 22ct, 18ct) and scrap gold trade-in guidance. Legacy `/bullion` permanently redirects (`301`) here. |
| **`/showroom`** | Hayes Flagship Showroom guide (136 Uxbridge Road), live opening status, interactive map, and roadside parking info. |
| **`/faqs`** | Searchable knowledge base with `FAQPage` JSON-LD schema. |
| **`/articles` & `/articles/[slug]`** | Goldsmith Knowledge Hub with editorial guides and `Article` JSON-LD metadata. |
| **`/contact`** | On-site consultation form, VIP WhatsApp routing, direct landline calling, and corporate credentials. |
| **`/privacy` & `/terms`** | UK GDPR Privacy Policy, Commercial Terms, and UK Hallmarking Act 1973 compliance. |
| **`/test-404` & `not-found`** | Interactive 404 Crucible experience with HTML5 canvas spark physics. |

### Admin & API Routes
* **Admin Suite:** `/admin/login`, `/admin`, `/admin/pieces/new`, `/admin/pieces/[id]`, `/admin/leads`, `/admin/homepage`, `/admin/media`, `/admin/reviews`, `/admin/showroom`, `/admin/help`
* **API Endpoints:** `/api/admin/upload` (direct signed-URL Supabase media upload), `/api/gold-rates` (live bullion rate feed)

---

## 5. SEO, AEO & Security Headers

* **Canonical & Social Metadata:** Canonicalized to `https://www.niraj-jewellers.co.uk` with high-DPI live layout OpenGraph and Twitter cards (`/og-image.jpg`, `/og-image.png`), auto-generated `sitemap.xml`, and `robots.txt`.
* **Structured Data (JSON-LD):** `JewelryStore`, `LocalBusiness`, `Organization`, `FAQPage`, and `Article` schemas with Hayes geo-coordinates (`51.5229, -0.4228`).
* **Security Headers (`next.config.ts`):** Strict CSP allowing Supabase Cloud Storage & APIs, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and `Strict-Transport-Security` (HSTS preload).

---

## 6. Technology Stack

```
Next.js 15.5 (App Router, Server Components, ISR & Route Handlers)
React 19.3
TypeScript 5.7
Tailwind CSS 3.4 (Custom Luxury Palette & Typography)
Supabase (@supabase/supabase-js & @supabase/ssr - Postgres DB & Cloud Storage)
Framer Motion 11.15
Lucide React 0.469
Three.js & HTML5 Canvas
```

---

## 7. Environment Setup & Commands

Copy `.env.example` to `.env` and configure your Supabase and optional API keys:

```bash
cp .env.example .env
```

### Development Server
```bash
npm run dev
# Starts local development server on http://localhost:3000
```

### Production Build & Lint
```bash
npm run build
npm run lint
```

---

## 8. Corporate & Legal Credentials

* **Company Name:** Niraj Jewellers Ltd
* **Trading Name:** Niraj Jewellers
* **Company Registration:** No. 05074588 (Registered in England & Wales)
* **Registered & Showroom Address:** 136 Uxbridge Road, Hayes, Middlesex, UB4 0JH, UK
* **VAT Registration Number:** GB 674 7451 05 (No: 674745105)
* **Telephone:** Landline: `020 8573 9323` | Mobile/WhatsApp: `07955 565137`
* **UK Hallmarking Compliance:** London Assay Office (Goldsmiths' Hall, London EC2V 8AQ)
* **Copyright:** © 2026 Niraj Jewellers Ltd. All Rights Reserved.
