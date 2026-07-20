# PRD — Divyansh AI Labs Website

## Original Problem Statement
Redesign the Divyanshai Labs (Divyansh AI Labs) website into a modern, premium, award-worthy, responsive corporate site for an IT Training & Software Development company. Modern SaaS UI, glassmorphism, smooth animations, sticky nav, smooth scrolling, mobile-first, SEO optimized. Pages: Home, About, Products/Courses, Services, Contact. Add a NEW "SAP Training" course. Extra features: WhatsApp/Call floating buttons, scroll-to-top, loader, testimonial slider, FAQ accordion, course search, contact form validation, newsletter.

## User Choices (explicit)
- Colors: navy #003c72, gold #fdd707, black #000, white #fff (hard constraint)
- Font: Poppins (accent: Cormorant Garamond italic for editorial numerals)
- Logo: Divyansh shield crest ("The Light of Timeless Learning")
- Art direction: Awwwards-level, kinetic hero with masked line reveal, framer-motion + Lenis smooth scroll, parallax hero, editorial marquee, numbered manifesto.
- Stack: React + FastAPI + MongoDB (platform default). Contact form + newsletter functional (stored in DB). No email integration (not confirmed). No auth.

## Architecture
- Frontend: React 19, framer-motion, lenis, react-fast-marquee, lucide-react, sonner, tailwind. Routes: /, /about, /products, /services, /contact.
- Backend: FastAPI, MongoDB (motor). Endpoints (all /api): POST/GET /contact, POST /newsletter (idempotent), POST/GET /enquiry.
- Design tokens in index.css + tailwind extend (navy/gold, Poppins). Content centralized in src/data/content.js.

## What's Been Implemented (2025-12, iteration 1) — MVP COMPLETE
- Premium dark navy/gold theme, Poppins font, shield logo, SEO meta + OG tags + favicon.
- Home: kinetic masked hero + parallax, brand marquee, Why-Choose bento, numbered manifesto, animated stat counters, featured courses (SAP highlighted "NEW"), services preview, corporate training + internship split panels, testimonial slider, trusted-companies marquee, placement assistance, FAQ accordion, functional contact form + Google Map.
- About / Services / Products / Contact pages composed from shared sections. Products has course search + enroll dialog.
- Functional: contact form (validation) -> /api/contact, newsletter -> /api/newsletter, enroll dialog -> /api/enquiry. All stored in Mongo.
- Extras: on-load loader, WhatsApp + Call floating buttons, scroll-to-top, mobile menu, Lenis smooth scroll, aria-expanded on FAQ.
- Testing: backend 10/10 pytest pass; frontend 16/16 critical flows pass. No open bugs.

## Backlog / Next Actions
- P1: Email notification on contact submission (Emergent-managed Resend) — pending user confirmation.
- P1: Admin dashboard to view contact/newsletter/enquiry submissions.
- P2: Replace placeholder contact details (phone/email/address/map) with real ones from client.
- P2: Blog / resources section, individual course detail pages with curriculum + pricing.
- P2: Lighthouse pass (image optimization already lazy-loaded; verify >90).
