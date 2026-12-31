# KAVIYARASUVELU.IN — Kaviyarasu Velu | Personal Portfolio Website

> **Production-ready creative-editorial personal portfolio for Kaviyarasu Velu — Web Developer & Digital Marketing Executive.**  
> **Live Domain:** [https://kaviyarasuvelu.in](https://kaviyarasuvelu.in) · **Stack:** HTML5 · CSS3 · Vanilla JavaScript · GitHub · Vercel · Formspree

---

## Table of Contents

1. [Project Overview & Positioning](#1-project-overview--positioning)
2. [Website Architecture & Routes](#2-website-architecture--routes)
3. [Complete Project Structure](#3-complete-project-structure)
4. [Brand Identity & Logo System](#4-brand-identity--logo-system)
5. [Design System & Tokens](#5-design-system--tokens)
6. [Typography Hierarchy](#6-typography-hierarchy)
7. [Reusable UI Components](#7-reusable-ui-components)
8. [Icons & Official Brand Logo Assets](#8-icons--official-brand-logo-assets)
9. [Homepage Sections & Verified Content](#9-homepage-sections--verified-content)
10. [Dedicated Case-Study Pages](#10-dedicated-case-study-pages)
11. [Motion System, Preloader & Micro-Interactions](#11-motion-system-preloader--micro-interactions)
12. [Contact Form, Spam Protection & Resume Download](#12-contact-form-spam-protection--resume-download)
13. [Technical SEO, Structured Data & Keyword Map](#13-technical-seo-structured-data--keyword-map)
14. [Image SEO & Alt-Text Audit](#14-image-seo--alt-text-audit)
15. [Performance, Accessibility & Security](#15-performance-accessibility--security)
16. [Local Preview & Development](#16-local-preview--development)
17. [GitHub & Vercel Deployment Guide](#17-github--vercel-deployment-guide)
18. [Google Search Console & Post-Launch Checklist](#18-google-search-console--post-launch-checklist)
19. [Maintenance Guide & Pending Updates](#19-maintenance-guide--pending-updates)

---

## 1. Project Overview & Positioning

**KAVIYARASUVELU.IN** is a custom-built, framework-free personal portfolio designed to establish credibility, demonstrate practical SEO and web-development execution, and convert visitors into interviews, collaborations, or freelance enquiries.

- **Owner:** Kaviyarasu Velu
- **Title:** Web Developer & Digital Marketing Executive
- **Location:** Nungambakkam, Chennai, Tamil Nadu, India
- **Email:** `ikaviyarasuvelu@gmail.com`
- **Phone / WhatsApp:** `+91 8883094601` (`https://wa.me/918883094601`)
- **LinkedIn:** [linkedin.com/in/kaviyarasuvelu](https://www.linkedin.com/in/kaviyarasuvelu/)
- **Target Audience:** HR recruiters, Digital Marketing Managers, SEO agencies, business owners, and potential freelance clients.
- **Core Principle:** Zero fabricated achievements, zero invented client objectives, zero fake proficiency ratings, zero exposed API secrets, and zero unnecessary frontend frameworks.

---

## 2. Website Architecture & Routes

Hybrid multi-page static site configured with `cleanUrls: true` and `trailingSlash: false` in `vercel.json`:

| Clean Route | Source File | Indexable | Purpose |
| :--- | :--- | :--- | :--- |
| `/` | `index.html` | Yes (`index, follow`) | Primary editorial homepage containing Preloader, Header, Hero, Metrics, About + Credentials, Skills & Tools, Experience, 2 Featured Projects, Contact (with exclusive Resume download), and Footer |
| `/projects/ashmijaincolor` | `projects/ashmijaincolor.html` | Yes (`index, follow`) | Agency-style case study for Ashmija in Color (`www.ashmijaincolor.in`) |
| `/projects/arun-prasath` | `projects/arun-prasath.html` | Yes (`index, follow`) | Agency-style case study for Arun Prasath P (`arunprasathp.vercel.app`) |
| `/projects/ashmi-jain-color` | *(301 redirect in `vercel.json`)* | Redirect | Permanent redirect → `/projects/ashmijaincolor` |
| `/404` | `404.html` | No (`noindex, follow`) | Custom editorial Not Found page with recovery links |

---

## 3. Complete Project Structure

```text
IKVDM/
├── index.html                           # Homepage
├── 404.html                             # Custom 404 page
├── vercel.json                          # Clean URLs, redirects, security & cache headers
├── robots.txt                           # Search crawler rules & sitemap pointer
├── sitemap.xml                          # Canonical indexable URLs (3 pages)
├── site.webmanifest                     # Web App Manifest (name, theme, icons)
├── .gitignore                           # Excludes OS, editor, .vercel, .env, logs
├── README.md                            # Master project documentation (this file)
│
├── projects/
│   ├── ashmijaincolor.html              # Case Study 01 — Ashmija in Color
│   └── arun-prasath.html                # Case Study 02 — Arun Prasath P
│
├── css/                                 # Strict load order
│   ├── tokens.css                       # Single source of truth for all design tokens
│   ├── style.css                        # Reset, editorial layout, all page sections
│   ├── components.css                   # Reusable UI primitives
│   ├── animations.css                   # Preloader, scroll reveals, micro-interactions, reduced-motion
│   ├── project.css                      # Case-study layout, feature grid, related card, lightbox
│   └── responsive.css                   # Breakpoint rules (1024px, 860px, 720px, 420px)
│
├── js/                                  # Modular Vanilla JS (deferred, zero frameworks)
│   ├── preloader.js                     # Branded KV symbol outline draw + quote + failsafe
│   ├── navigation.js                    # Sticky header, scroll progress, ScrollSpy, mobile drawer
│   ├── animations.js                    # IntersectionObserver reveals, counters, safety fallback
│   ├── contact.js                       # Validation, honeypot, timing check, Formspree async submit
│   ├── project.js                       # Accessible lightbox preview for case-study mockups
│   └── main.js                          # App init, dynamic year, copy email, back-to-top, transitions
│
└── assets/
    ├── documents/
    │   └── resume.pdf                   # Official Resume PDF (44 KB, linked ONLY in Contact)
    ├── icons/
    │   ├── tools/                       # 16 official brand SVG logos (Simple Icons / Devicon / Wikimedia)
    │   │   ├── canva.svg
    │   │   ├── capcut.svg
    │   │   ├── css3.svg
    │   │   ├── figma.svg
    │   │   ├── git.svg
    │   │   ├── github.svg
    │   │   ├── google-ads.svg
    │   │   ├── google-analytics-4.svg
    │   │   ├── google-keyword-planner.svg
    │   │   ├── google-search-console.svg
    │   │   ├── html5.svg
    │   │   ├── javascript.svg
    │   │   ├── meta.svg
    │   │   ├── postgresql.svg
    │   │   ├── supabase.svg
    │   │   └── vercel.svg
    │   └── ui/                          # 11 official Lucide UI icons (lucide-static v1.96.0, ISC)
    │       ├── arrow-left.svg
    │       ├── arrow-right.svg
    │       ├── arrow-up-right.svg
    │       ├── check.svg
    │       ├── copy.svg
    │       ├── download.svg
    │       ├── mail.svg
    │       ├── map-pin.svg
    │       ├── phone.svg
    │       ├── send.svg
    │       └── x.svg
    └── images/
        ├── logo/
        │   ├── kv-logo-full-original.png   # Unmodified master upload (symbol + wordmark)
        │   ├── kv-symbol.png               # 256×256 transparent original-color symbol (light surfaces)
        │   ├── kv-symbol-512.png           # 512×512 high-res original-color symbol
        │   ├── kv-symbol-light.png         # 256×256 pure-white symbol (dark/cobalt surfaces)
        │   ├── kv-symbol-light-512.png     # 512×512 high-res white symbol (preloader crossfade)
        │   ├── kv-favicon-16.png           # Browser favicon (16×16)
        │   ├── kv-favicon-32.png           # Browser favicon (32×32)
        │   ├── kv-favicon-64.png           # Browser favicon (64×64)
        │   ├── kv-apple-touch-icon.png     # iOS Home Screen icon (180×180)
        │   ├── kv-icon-192.png             # Web App Manifest icon (192×192)
        │   ├── kv-icon-512.png             # Web App Manifest icon (512×512)
        │   └── kv-og-card.png              # Branded social sharing preview card (1200×630)
        ├── profile/
        │   ├── kaviyarasu-portrait.jpg      # Original studio portrait upload
        │   └── kaviyarasu-portrait-800.jpg  # Optimised 800×1046 portrait used in hero (LCP)
        └── projects/
            ├── ashmijaincolor-thumb.svg     # 1440×900 desktop+mobile placeholder mockup
            └── arun-prasath-thumb.svg       # 1440×900 desktop+mobile placeholder mockup
```

---

## 4. Brand Identity & Logo System

The supplied IKV logo artwork is preserved faithfully with **zero distortion, recreation, or recolouring** of the light-surface asset. Per the product spec, the **primary website header uses the symbol only** (without a wordmark).

| Variant | File | Surface | Usage |
| :--- | :--- | :--- | :--- |
| Master Archive | `kv-logo-full-original.png` | Light | Unmodified source reference |
| Symbol (Original Color) | `kv-symbol.png` | White / Light Grey | Sticky header navigation (`40×40`) |
| Symbol (Pure White) | `kv-symbol-light.png` / `-512.png` | Deep Navy / Cobalt | Footer (`46×46`) & Preloader |
| Browser & App Icons | `kv-favicon-{16,32,64}.png`, `kv-apple-touch-icon.png`, `kv-icon-{192,512}.png` | Dark Navy Square | Tabs, bookmarks, iOS, `site.webmanifest` |
| Social Share Card | `kv-og-card.png` (`1200×630`) | Deep Navy + Cobalt | Open Graph (`og:image`) & Twitter/X (`twitter:image`) |

**Sizing & Clear-Space Tokens (`css/tokens.css`):**
- `--logo-size-sm`: `32px`
- `--logo-size-md`: `40px` (header)
- `--logo-size-lg`: `46px` (footer)
- `--logo-size-preloader`: `clamp(92px, 12vw, 122px)`
- `--logo-clear-space`: `0.625rem` (`10px` minimum padding around symbol; `≥ 0.25×` height)

---

## 5. Design System & Tokens

All colours, typography, spacing, radii, shadows, motion curves, and z-index layers live in a single source of truth: **`css/tokens.css`**. Zero hardcoded hex colours exist anywhere outside `css/tokens.css`.

### Colour Palette (Editorial White / Light Grey / Cobalt / Deep Navy)

| Role | Token | Value | Notes |
| :--- | :--- | :--- | :--- |
| Primary Background | `--bg-primary` | `#FFFFFF` | Main page canvas |
| Off-White Surface | `--bg-offwhite` | `#FCFCFD` | Subtle canvas variant |
| Secondary Background | `--bg-secondary` | `#F4F5F7` | Metrics, Skills, Contact panels |
| Tertiary Background | `--bg-tertiary` | `#ECEEF2` | Portrait studio frame (`multiply` blend) |
| Hover Surface | `--bg-surface-hover` | `#FAFBFD` | Card hover tint |
| Dark Surface | `--bg-dark` | `#0A111F` | Preloader, Footer, Mobile Drawer |
| Dark Elevated | `--bg-dark-elevated` | `#111C31` | Cards inside dark surfaces |
| Primary Text | `--text-primary` | `#0B1220` | Headings & primary copy (~18.7:1 on white) |
| Secondary Text | `--text-secondary` | `#475569` | Body paragraphs (~7.5:1 on white) |
| Muted Text | `--text-muted` | `#64748B` | Captions, metadata (~4.8:1 on white, AA) |
| Inverse Text | `--text-inverse` | `#FFFFFF` | Copy on navy/cobalt |
| Inverse Muted | `--text-inverse-muted` | `#A8B6CB` | Secondary text on navy |
| Cobalt Accent | `--accent-blue` | `#1D4ED8` | Primary CTAs, eyebrows, links (~6.7:1 on white) |
| Cobalt Hover | `--accent-blue-hover` | `#163FB0` | Interactive hover state |
| Cobalt Editorial Band | `--accent-blue-deep` | `#143CB8` | Experience section background |
| Cobalt Ink | `--accent-blue-ink` | `#1E3A8A` | High-contrast text in soft blue badges |
| Cobalt Soft / Border | `--accent-blue-soft` / `--accent-blue-border` | `#EFF6FF` / `#BFDBFE` | Foundational Paid Ads band, copy pill |
| Brand Reference | `--brand-emerald` | `#006B58` | Native reference hue of supplied IKV logo |
| Borders | `--border-color` / `--border-strong` / `--border-dark` | `#E2E8F0` / `#CBD5E1` / `#1E293B` | Hairline Swiss editorial dividers |
| Semantic Status | `--status-{success,warning,error}` | `#047857`, `#92400E`, `#B91C1C` | Paired with `*-bg` and `*-border` tokens |

Design ethos: sharp editorial radii (`2px`/`4px`), hairline borders, generous whitespace, **no gradients, no neon glows, no excessive glassmorphism**.

### Spacing, Containers & Breakpoints
- Spacing scale: `4px` base (`--space-1: 0.25rem` → `--space-32: 8rem`)
- Container widths: `--container-max: 1280px`, `--container-narrow: 920px`
- Fluid horizontal padding: `--container-pad: clamp(1.25rem, 4vw, 3rem)`
- Responsive breakpoints (`css/responsive.css`):
  - **Desktop wide:** `> 1024px`
  - **Tablet:** `≤ 1024px`
  - **Navigation collapse (mobile drawer):** `≤ 860px`
  - **Dedicated mobile redesign:** `≤ 720px`
  - **Compact mobile:** `≤ 420px`

---

## 6. Typography Hierarchy

Loaded via Google Fonts with `preconnect` and `display=swap`:
- **Display:** `Plus Jakarta Sans` (`--font-display`)
- **Body:** `Inter` (`--font-body`)
- **Monospace Metadata / Index:** `JetBrains Mono` (`--font-mono`)

| Role | Token | Size |
| :--- | :--- | :--- |
| Display / Hero H1 | `--text-hero` (tuned in `.hero__title`) | `clamp(2.35rem, 4.9vw, 4.35rem)` (mobile `clamp(2.05rem, 8.6vw, 3rem)`) |
| Section H2 | `--text-3xl` | `clamp(2.125rem, 3.6vw, 3.25rem)` |
| Lead / Subsection H3 | `--text-2xl` | `clamp(1.625rem, 2.4vw, 2.125rem)` |
| Card Heading | `--text-xl` | `clamp(1.25rem, 1.6vw, 1.5rem)` |
| Lead Body | `--text-lg` | `clamp(1.0625rem, 1.2vw, 1.1875rem)` |
| Body | `--text-base` | `1rem` (`16px`) |
| UI / Nav / Form | `--text-sm` | `0.875rem` (`14px`) |
| Eyebrow / Label | `--text-xs` | `0.75rem` (`12px`) |
| Micro Badge / Tooltip | `--text-2xs` | `0.6875rem` (`11px`) |

---

## 7. Reusable UI Components

Defined in **`css/components.css`** and **`css/style.css`**:

- **Buttons:** `.btn`, `.btn--primary`, `.btn--secondary`, `.btn--dark`, `.btn--inverse`, `.btn--ghost-light`, `.btn--full`
- **Links:** `.text-link`, `.desktop-nav__link`, `.contact-row__action-link`, `.back-to-top`
- **Navigation:** `.site-header`, `.desktop-nav`, `.nav-toggle`, `.mobile-drawer`
- **Cards:** `.card`, `.card--subtle`, `.card--interactive`, `.card--dark`, `.project-card`, `.tool-card`, `.capability-tile`, `.related-card`
- **Section Labels & Captions:** `.eyebrow`, `.eyebrow--light`, `.eyebrow--white`, `.section-index`, `.label-mono`, `.caption`
- **Badges:** `.badge`, `.badge--accent`, `.badge--success`, `.badge--warning`, `.badge--error`
- **Dividers:** `.divider`, `.divider--strong`, `.divider--dashed`, `.divider--dark`, `.divider--cobalt`
- **Forms:** `.form-group`, `.form-label`, `.form-control`, `.form-error`, `.form-status--success`, `.form-status--error`, `.form-spinner`
- **Tooltips:** `.tooltip-host` + `.tooltip` (hover & `:focus-visible`, automatically hidden on coarse-pointer touch screens)
- **Icon Containers:** `.icon-box`, `.icon-box--sm`, `.icon-box--lg`, `.icon-box--accent`, `.icon-box--dark`, `.lucide-icon`
- **Logo Lockup:** `.logo-lockup`, `.logo-lockup--sm`, `.logo-lockup--lg`

---

## 8. Icons & Official Brand Logo Assets

### Generic UI Icons (`assets/icons/ui/`)
11 official **Lucide** (`lucide-static v1.96.0`, ISC license) SVGs: `arrow-left`, `arrow-right`, `arrow-up-right`, `check`, `copy`, `download`, `mail`, `map-pin`, `phone`, `send`, `x`. Sized consistently via `--icon-{xs,sm,md,lg}` (`14px`, `16px`, `20px`, `24px`).

### Official Tool & Technology Brand Logos (`assets/icons/tools/`)
16 authentic local vector SVGs (zero external CDN requests at runtime, zero AI-generated substitutes, zero emoji):

| Category | Tool | Filename | Source | Experience Level |
| :--- | :--- | :--- | :--- | :--- |
| **Analytics** | Google Search Console | `google-search-console.svg` | Simple Icons | Practical |
| | Google Analytics 4 | `google-analytics-4.svg` | Simple Icons | Practical |
| | Google Keyword Planner | `google-keyword-planner.svg` | Simple Icons (parent Google Ads mark) | Practical |
| **Creative** | Canva | `canva.svg` | Devicon | Practical |
| | Figma | `figma.svg` | Devicon | Practical |
| | CapCut | `capcut.svg` | Wikimedia Commons (`Capcut-icon.svg`) | Practical |
| **Development** | HTML5 | `html5.svg` | Devicon | Practical |
| | CSS3 | `css3.svg` | Devicon | Practical |
| | JavaScript | `javascript.svg` | Devicon | Practical |
| | Git | `git.svg` | Devicon | Practical |
| | GitHub | `github.svg` | Simple Icons | Practical |
| | Vercel | `vercel.svg` | Simple Icons | Practical |
| | Supabase | `supabase.svg` | Devicon | Practical |
| | PostgreSQL | `postgresql.svg` | Devicon | Practical |
| **Paid Advertising** | Google Ads | `google-ads.svg` | Simple Icons | **Foundational Knowledge** |
| | Meta Ads | `meta.svg` | Simple Icons | **Foundational Knowledge** |

**Interaction:** Displayed monochrome by default (`grayscale(100%)` at `0.72` opacity); hover, `:focus-visible`, and `:active` smoothly reveal authentic brand colours with subtle `scale(1.1)`. Crisp `.dark-surface` inversion styles are also included.

---

## 9. Homepage Sections & Verified Content

1. **Navigation (`.site-header`):** Sticky symbol-only IKV logo, `Home`, `About`, `Skills`, `Projects`, `Contact`, scroll-progress hairline, and responsive mobile drawer (no resume button in header per PRD).
2. **Hero (`.hero`):** Split editorial layout with identity line (`Kaviyarasu Velu / Chennai, India`), masked headline (*"Making Brands More Visible. Turning Visibility Into Growth."*), supporting value statement, **View My Work** & **Let's Connect** CTAs, real studio portrait (`kaviyarasu-portrait-800.jpg` blended inside `#ECEEF2` frame with `fetchpriority="high"`), and compact metrics strip:
   - `500+` Search Clicks
   - `2,500+` Impressions
   - `100` Customer Enquiries
   - `3+` Client Websites  
   *(Explicitly footnoted as supplied project/freelance figures, not independently verified third-party audits.)*
3. **About (`#about`):** 5-part editorial storytelling layout:
   - Personal introduction
   - Professional background (`KYRAV DIGITAL`, 2025–2026, B.E. CSE CGPA 8.5)
   - Approach to digital marketing
   - Career interests & direction (cobalt-accented panel)
   - **7 Core Strengths index:** Search Engine Optimisation, Keyword Research, On-page SEO, Technical SEO and indexing, Competitor Analysis, Content Optimisation, Website Development
   - **Credentials strip:** Education (B.E. CSE, UCE BIT Campus Tiruchirapalli, CGPA 8.5, 2022–2026; HSC, Sri Vivekananda Matriculation HSS, Kallakurichi, 2020–2022), Certifications (*Google Ads for Beginners* Coursera Project Dec 2026, *Basics of Digital Marketing* UniAthena May 2026, *UI/UX Design* Simplilearn Apr 2024), Languages (*English*, *Tamil*).
4. **Skills & Tools (`#skills`):** Credibility legend + 5 organised categories (*SEO & Digital Marketing* 3×2 capability matrix, *Analytics*, *Creative*, *Development*, *Paid Advertising* clearly distinguished as Foundational Knowledge). Zero fake percentages or rating bars.
5. **Experience (`#experience`, cobalt editorial band):** **KYRAV DIGITAL** — Freelance Web Developer & SEO Analyst, Erode · 2025–2026. All 7 verified resume responsibilities listed cleanly.
6. **Featured Projects (`#projects`):** Exactly 2 editorial case-study cards with desktop/mobile mockups, timelines, live URLs, and smooth transitions into dedicated pages.
7. **Contact (`#contact`):** Conversion-focused heading, audience badges (*HR Recruiters*, *Marketing Teams*, *Freelance Clients*), direct email with copy button, LinkedIn, WhatsApp & Phone, Location, **exclusive Resume PDF download**, and live Formspree contact form.
8. **Footer (`.site-footer`):** White KV symbol logo, branding statement, navigation links, email/WhatsApp/LinkedIn, dynamic copyright year (`data-current-year`), and accessible **Back to top** button.

---

## 10. Dedicated Case-Study Pages

Both case studies follow a consistent **7-part agency structure** (`Overview → Objectives → Role → Implementation → Results → Mockups & Gallery → Technologies`), plus breadcrumb navigation, lightbox cover preview, live website link, and a 2-column **Related Project** preview card:

- **Case Study 01 — Ashmija in Color** (`projects/ashmijaincolor.html` → `/projects/ashmijaincolor`)
  - Live URL: [https://www.ashmijaincolor.in](https://www.ashmijaincolor.in) · Period: May 2026 – July 2026
  - Stack: HTML, CSS, JavaScript, Supabase/PostgreSQL, Python
  - Features built: Gallery, Testimonials, FAQ, Contact Form, Python-based AI Review Replies, On-page SEO
  - Supplied results: `500+` clicks (`20%+` CTR across `2,500` impressions), `2,500+` impressions, `100` enquiries
  - Placeholders kept honestly labeled: formal client objectives, deeper technical notes, live screenshots.

- **Case Study 02 — Arun Prasath P** (`projects/arun-prasath.html` → `/projects/arun-prasath`)
  - Live URL: [https://arunprasathp.vercel.app](https://arunprasathp.vercel.app) · Period: July 2026 – Dec 2026
  - Stack: HTML, CSS, Vanilla JavaScript, Formspree, Vercel
  - Features built: Responsive Website, SEO Implementation, Contact Form (Formspree), Vercel Deployment
  - Placeholders kept honestly labeled: formal client objectives, traffic/business metrics & feedback, live screenshots.

---

## 11. Motion System, Preloader & Micro-Interactions

Engineered strictly with GPU-composited CSS (`transform`, `opacity`, `clip-path`) and lightweight Vanilla JS:

- **Preloader (`js/preloader.js`):**
  - Traces the exact outline of the supplied KV symbol (`0ms`) → crossfades to the complete crisp white PNG symbol + verified quote (`580ms`) → eases progress bar to `100%` (`1500ms`) → smooth curtain exit (`1850ms` total).
  - Quote (speech to the Knight Foundation, 2008): *"The Web does not just connect machines, it connects people."* — **Tim Berners-Lee**
  - Plays **once per browser session** (`sessionStorage`); append `?preloader=1` to replay during testing.
  - Supports **Skip intro** button, `Escape` key dismissal, `3.4s` hard failsafe, and automatic bypass under `prefers-reduced-motion: reduce`.
- **Hero Choreography:** Masked line-by-line headline reveal (`.hero-line__inner`) + curtain clip-path portrait entrance (`.hero-portrait-reveal`).
- **Scroll Reveals (`js/animations.js`):** `IntersectionObserver` reveals, animated counters (`en-IN` locale formatting), compositor `will-change` cleanup after `1.1s`, and a `2.4s` viewport safety fallback so content never stays hidden.
- **Editorial Micro-Interactions:** Hairline `.section-header` rule-draw animation, pointer-only subtle hover lifts on buttons/cards, staggered mobile drawer item slide-in (`40ms` → `220ms`), tactile `:active` icon press feedback, ScrollSpy nav underline, smooth anchor scrolling, **Back to top**, and cross-page fade transitions (`data-transition`).
- **Accessibility Safeguard:** Both `@media (prefers-reduced-motion: reduce)` and `<noscript>` disable animations and force all content immediately visible.

---

## 12. Contact Form, Spam Protection & Resume Download

- **Form Endpoint:** Live Formspree integration (`action="https://formspree.io/f/mnpvwlor"`).
- **Zero Exposed Secrets:** Submissions use standard Formspree `POST` with `Accept: application/json`; no private API keys exist in frontend source.
- **Fields & Validation (`js/contact.js`):** Name (`≥ 2` chars), Email (regex format), Subject (`≥ 3` chars), Message (`≥ 15` chars). Inline blur/input validation with `aria-invalid` and live `role="alert"` messages.
- **Spam Protection:** Hidden `_gotcha` honeypot field + lightweight `2.5s` elapsed-time check against instant bot submissions (no disruptive CAPTCHAs).
- **Feedback States:** Loading spinner button, accessible `role="status"` success confirmation, and actionable error banner with direct `mailto:ikaviyarasuvelu@gmail.com` fallback.
- **Resume Download:** `assets/documents/resume.pdf` (`44 KB`) is linked **exclusively** inside the Contact section of `index.html`.

---

## 13. Technical SEO, Structured Data & Keyword Map

### Keyword Strategy (No Fabricated Search Volumes)

| Page | Intent | Primary Keywords | Supporting Keywords |
| :--- | :--- | :--- | :--- |
| `/` | Navigational / Commercial | `Kaviyarasu Velu`, `Web Developer & Digital Marketing Executive` | `Kaviyarasu Velu SEO`, `SEO Specialist portfolio`, `Digital Marketing Specialist portfolio`, `SEO and website development`, `SEO freelancer India`, `Freelance SEO specialist` |
| `/projects/ashmijaincolor` | Informational / Proof | `Ashmija in Color case study`, `mural artist website SEO` | `on-page SEO case study`, `Supabase PostgreSQL website`, `Python AI review replies` |
| `/projects/arun-prasath` | Informational / Proof | `Arun Prasath P personal branding website` | `responsive portfolio website`, `Formspree contact form Vercel`, `SEO implementation portfolio` |
| `/404` | Error Handling | — (`noindex, follow`) | Not targeted for search |

### Page-Wise Metadata

| Page | `<title>` | Canonical | Social Card |
| :--- | :--- | :--- | :--- |
| `/` | `Kaviyarasu Velu \| Web Developer & Digital Marketing Executive` | `https://kaviyarasuvelu.in/` | `kv-og-card.png` (`1200×630`) |
| `/projects/ashmijaincolor` | `Ashmija in Color — Case Study \| Kaviyarasu Velu` | `https://kaviyarasuvelu.in/projects/ashmijaincolor` | `kv-og-card.png` (`1200×630`) |
| `/projects/arun-prasath` | `Arun Prasath Personal Branding Website — Case Study \| Kaviyarasu Velu` | `https://kaviyarasuvelu.in/projects/arun-prasath` | `kv-og-card.png` (`1200×630`) |
| `/404` | `Page Not Found (404) \| Kaviyarasu Velu` | *(omitted)* | `noindex, follow` |

### JSON-LD Structured Data (Validated Strict JSON)
- **Homepage:** `@graph` with `Person` (`#person`, official portrait, Chennai address, verified LinkedIn `sameAs`, `knowsLanguage`, `knowsAbout`), `WebSite` (`#website`, `en-IN`), and `ProfilePage` (`#profilepage`).
- **Both Case Studies:** `BreadcrumbList` + `CreativeWork` referencing `#person`, `dateCreated`, accurate descriptions, and technology keywords.

### Crawl Files & Headers
- `robots.txt`: `Allow: /` + `Sitemap: https://kaviyarasuvelu.in/sitemap.xml`.
- `sitemap.xml`: Valid XML containing **only** the 3 canonical indexable URLs (excludes `/404` and redirect `/projects/ashmi-jain-color`).
- `vercel.json`: Clean URLs, `301` redirect, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and immutable 1-year caching for `/assets/*`.

---

## 14. Image SEO & Alt-Text Audit

| Asset | Dimensions | Loading | Alt Text |
| :--- | :--- | :--- | :--- |
| `kv-symbol.png` (header) | `40×40` | eager | `"Kaviyarasu Velu logo"` |
| `kv-symbol-light.png` (footer) | `46×46` | eager | `"Kaviyarasu Velu logo"` |
| `kv-symbol-light-512.png` (preloader) | `512×512` | eager | `""` (decorative inside `aria-hidden="true"`) |
| `kaviyarasu-portrait-800.jpg` (hero LCP) | `800×1046` | eager, `fetchpriority="high"` | `"Kaviyarasu Velu professional portrait"` |
| `kv-og-card.png` (meta) | `1200×630` | meta | Descriptive `og:image:alt` & `twitter:image:alt` per page |
| `ashmijaincolor-thumb.svg` | `1440×900` | lazy (cards) / eager + `fetchpriority="high"` (cover) | `"Placeholder desktop and mobile mockup for Ashmija in Color website"` |
| `arun-prasath-thumb.svg` | `1440×900` | lazy (cards) / eager + `fetchpriority="high"` (cover) | `"Placeholder desktop and mobile mockup for Arun Prasath P personal branding website"` |
| `assets/icons/tools/*.svg` (16 icons) | `36×36` | lazy | `"<Tool Name> logo"` |
| Case-study tech stack inline icons | `18×18` | eager | `""` (adjacent visible text names each technology) |
| Lightbox modal `<img>` | dynamic | JS-set | `src` omitted initially (set only on open) |

---

## 15. Performance, Accessibility & Security

- **Performance Targets (to measure post-deploy via Lighthouse/PSI):** LCP `≤ 2.5s`, INP `≤ 200ms`, CLS `≤ 0.1`. Zero JS frameworks, deferred scripts, explicit image dimensions, pre-prioritised hero LCP image, lazy-loaded below-the-fold images, immutable `/assets/*` caching.
- **Accessibility:** Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `footer`), skip-to-content link, one `<h1>` per page, keyboard-operable drawer/lightbox/tooltips, visible focus rings on light & dark surfaces, AA contrast, proper form labels & `aria-describedby`, `prefers-reduced-motion` support.
- **Security:** HTTPS enforced on Vercel, zero exposed API secrets or tokens, all `target="_blank"` links include `rel="noopener noreferrer"`, security headers via `vercel.json`, honeypot + timing spam protection.

---

## 16. Local Preview & Development

No build step is required. Open `index.html` directly or serve locally using any static server (recommended so root-relative paths on `404.html` and `site.webmanifest` behave identically to Vercel):

```powershell
# Using VS Code Live Server (recommended), OR Python:
python -m http.server 8080
```

Preview tips:
- Append `?preloader=1` to `http://localhost:8080/?preloader=1` to replay the preloader inside the same browser session.
- Press `Escape` or click **Skip intro** to dismiss the preloader early.

---

## 17. GitHub & Vercel Deployment Guide

1. **Initialize & Push to GitHub:**
   ```powershell
   git init
   git add .
   git commit -m "Launch-ready KAVIYARASUVELU.IN portfolio"
   git branch -M main
   git remote add origin https://github.com/vkavi0607/ikv.git
   git push -u origin main
   ```
2. **Import into Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
   - Framework Preset: **Other** · Build Command: *(leave empty)* · Output Directory: `.`
3. **Connect Custom Domain (`kaviyarasuvelu.in`):**
   - In Vercel Project Settings → **Domains**, add `kaviyarasuvelu.in` and `www.kaviyarasuvelu.in` (set `www.kaviyarasuvelu.in` to permanently redirect to `https://kaviyarasuvelu.in`).
   - Update your domain registrar DNS records as instructed by Vercel and wait for HTTPS certificate issuance.
4. **Verify All Live Routes:**
   - `/` · `/projects/ashmijaincolor` · `/projects/arun-prasath`
   - `/projects/ashmi-jain-color` (`301` redirect to `/projects/ashmijaincolor`)
   - `/non-existent-page` (renders custom `404.html`)
   - `/robots.txt` · `/sitemap.xml` · `/site.webmanifest`
   - Resume download in Contact section & live Formspree submission (`mnpvwlor`).

---

## 18. Google Search Console & Post-Launch Checklist

- [ ] Add **Domain property** `kaviyarasuvelu.in` in Google Search Console and verify via DNS TXT record.
- [ ] Submit `https://kaviyarasuvelu.in/sitemap.xml` under **Sitemaps**.
- [ ] Run **URL Inspection → Test Live URL → Request Indexing** for:
  - `https://kaviyarasuvelu.in/`
  - `https://kaviyarasuvelu.in/projects/ashmijaincolor`
  - `https://kaviyarasuvelu.in/projects/arun-prasath`
- [ ] Run **PageSpeed Insights** / **Lighthouse** (mobile & desktop) and record actual CWV scores.
- [ ] Run **Rich Results Test** and **Schema Markup Validator** on the live URLs.
- [ ] Verify social sharing previews on **LinkedIn Post Inspector** and **X Card Validator** (`kv-og-card.png`).
- [ ] Submit one live test message via the Contact form and confirm receipt in Formspree (`mnpvwlor`).

---

## 19. Maintenance Guide & Pending Updates

### Already Integrated & Verified Locally
- Official KV symbol logo (light & dark variants, 6 favicon/app icon sizes, `site.webmanifest`, `1200×630` Open Graph card).
- Studio portrait (`kaviyarasu-portrait-800.jpg`), latest Resume PDF (`assets/documents/resume.pdf`), real LinkedIn & WhatsApp (`+91 8883094601`), live Formspree endpoint (`mnpvwlor`).
- 16 official brand SVG tool logos + 11 official Lucide UI icons.
- Modular design tokens (`css/tokens.css`, `0` hex leaks, `0` undefined vars), strict JSON-LD schema, `sitemap.xml`, `robots.txt`, `vercel.json`, and `.gitignore`.

### Pending Optional Enhancements (When Ready)
1. **Replace project mockup SVGs with real live website screenshots** (WebP/AVIF recommended) in `assets/images/projects/` and populate the gallery slots on `projects/ashmijaincolor.html` and `projects/arun-prasath.html`.
2. **Add confirmed case-study objectives, client feedback & Arun Prasath P metrics** by replacing the clearly labeled `.placeholder-callout` blocks.
3. **Update Resume PDF** anytime by overwriting `assets/documents/resume.pdf` with the exact same filename.
4. **Update `lastmod` dates in `sitemap.xml`** whenever you make meaningful content updates.

---

© Kaviyarasu Velu · [https://kaviyarasuvelu.in](https://kaviyarasuvelu.in)
