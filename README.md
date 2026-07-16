<div align="center">

# ⚡ Thriveni Enterprise

### One Enterprise. Five Disciplines. Zero Handoffs.

*A multi-service marketing website for a company that refuses to make clients hire five different vendors.*

[![Live Site](https://img.shields.io/badge/live-thrivenienterprise.com-25fc66?style=for-the-badge)](https://thrivenienterprise.com)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

</div>

<br>

## The Pitch, in One Breath

Most homeowners renovating a house end up juggling a solar vendor, a contractor, an AutoCAD drafter, an accountant, and — somehow, always last minute — someone to build them a website. Thriveni Enterprise exists so that's one phone call instead of five.

This repo is the marketing site that makes that pitch: fast, credible, and built to turn a visitor into a lead before they scroll past the hero section.

```
   ☀️  Solar Power        🏗️  Construction        📐  AutoCAD Design
        🧮  Tally Accounting        💻  Web Development

              ↓  all under one accountable team  ↓
```

<br>

## What's Actually Live Here

| Page | Job it has to do |
|---|---|
| `index.html` | Convert. Hero pitch, live solar-savings calculator, service grid, animated trust counters (`12+` years, `350+` projects, `98%` satisfaction), testimonials, FAQ, and a sticky lead-capture form. |
| `about.html` | Build trust. The company story, plus an animated "Orbiting Values" visual — Innovation, Trust, Quality, and Integrity revolving around the brand core on two counter-rotating rings. |
| `services.html` | Break down each of the five disciplines in enough technical detail that a skeptical visitor stops shopping around. |
| `contact.html` | Close. Full enquiry form + a floating "Get Free Consultation" popup available from anywhere on the site. |

<br>

## Design Philosophy

This isn't a template with a logo swapped in. A few decisions worth knowing about:

- **Dark, glowing, deliberate.** The visual language leans into a dark-navy-and-signal-green palette (`#25fc66`) that feels closer to a SaaS product than a typical local-services brochure site — because "we also do web development" is a claim the site has to *prove*, not just state.
- **Motion with a job to do.** Nothing animates just to animate. The solar calculator recalculates live as you drag a slider. The trust counters count up once, on scroll, so the numbers land instead of just appearing. The About page's orbit system pauses and lifts a value when you hover it, specifically so it's readable — motion in service of comprehension, not decoration.
- **The lead form is the actual product.** Everything upstream of it — hero, trust badges, case studies — exists to get a visitor to `Full Name / Phone / Location / Service Required / Message` with as little friction as possible. Form UX got disproportionate attention for exactly this reason.

<br>

## Under the Hood

```
thriveni-enterprise/
├── index.html              # Home — pitch, calculator, services, proof, lead form
├── about.html               # Story + orbiting values visual
├── services.html            # Deep-dive per discipline
├── contact.html              # Enquiry form + map/details
├── css/
│   └── style.css            # ~5,500 lines — single source of truth, no framework
├── js/
│   ├── script.js            # Nav, mobile drawer, FAQ accordion, scroll counters, form logic
│   └── hero-presentation.js  # Hero-specific interactions
└── images/
    └── favicon.png, assets…
```

**Stack, on purpose:** vanilla HTML/CSS/JS. No build step, no framework, no bundler — a small business site doesn't need a JavaScript framework's overhead, and it means anyone who inherits this repo can open `index.html` and start reading top to bottom. `--css-custom-properties` do the heavy lifting for theming (`--gradient-primary`, `--text-primary`, `--shadow-sm`, etc.), so the whole palette can be re-tuned from one `:root` block.

**Fonts:** [Syne](https://fonts.google.com/specimen/Syne) for display headings (that's where the personality lives), [Inter](https://fonts.google.com/specimen/Inter) for body copy (that's where the trust lives).

**Responsive strategy:** four target widths — desktop (≥1200px), tablet (≤1024px), mobile (≤768px), and small phones (≤480px) — with CSS Grid using `minmax(0, 1fr)` tracks throughout, specifically to avoid a real bug we hit: plain `1fr` tracks won't shrink below their content's intrinsic width, which was quietly pushing form fields outside their card at ~1000–1200px viewports.

<br>

## Running It Locally

No install, no dependencies. This is the whole setup:

```bash
git clone https://github.com/<your-username>/thriveni-enterprise.git
cd thriveni-enterprise

# pick whichever you have on hand
python3 -m http.server 3000
# or
npx serve .
```

Then open `http://localhost:3000`.

<br>

## A Few Things Worth Knowing If You're Picking This Up

- **iOS input zoom:** every form input is deliberately locked to `font-size: 16px` minimum. Anything smaller and Safari auto-zooms the page on focus — an easy regression to reintroduce if you're "just tightening up spacing a bit."
- **The nav's active-page highlight** is driven by a class toggle (`.nav-link.active`) with high-specificity `!important` styling in `style.css`. If it ever stops highlighting the current page *only in production*, check for stale/cached CSS or a build step that purges "unused" classes before reaching for a CSS fix — the styling logic itself is sound.
- **The popup and the full-page lead form intentionally have different input sizing.** The popup overrides the shared `.form-group` styles to stay compact on mobile; if you're editing form styles, check both contexts.

<br>

<div align="center">

**Built for a business that shows up for the whole project, not just their slice of it.**

*Solar. Structure. Drawings. Books. Web. One team, one number to call.*

</div>
