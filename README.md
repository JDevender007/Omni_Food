<div align="center">

<img src="./assets/header.svg" width="100%" alt="Omnifood - Never cook again!"/>

<img src="./assets/typing.svg" width="100%" alt="A healthy meal delivered to your door, every single day."/>

A fully responsive landing page for a fictional AI-powered meal-subscription service, built with nothing but **HTML, CSS and vanilla JavaScript**. No build step, no frameworks, no dependencies to install.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-320px%20to%201344px-e67e22?style=for-the-badge)
![axe-core](https://img.shields.io/badge/axe--core-0%20violations-3fb950?style=for-the-badge)
![PWA](https://img.shields.io/badge/PWA-ready-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)

**🌐 Live demo: [omnifood-devender.netlify.app](https://omnifood-devender.netlify.app/)** · **Repo:** [JDevender007/Omni_Food](https://github.com/JDevender007/Omni_Food)

<img src="./assets/marquee.svg" width="100%" alt="Built with HTML5, CSS Grid, Flexbox, vanilla JS and more"/>

</div>

<br/>

![Omnifood hero section](img/hero-min.png)

<img src="./assets/divider.svg" width="100%" alt=""/>

<div align="center">
<img src="./assets/b_about.svg" width="100%" alt="About"/>
</div>

Omnifood is a single-page marketing site: hero, press logos, a 3-step "how it works" walkthrough, meal cards, customer testimonials with a photo gallery, pricing plans, a lead-capture form and a full footer.

It started as the course project from Jonas Schmedtmann's _Build Responsive Real-World Websites with HTML & CSS_, then went through a correctness, accessibility and performance pass (see [Engineering notes](#engineering-notes)).

<div align="center">
<img src="./assets/stats.svg" width="100%" alt="5 breakpoints, 0 axe-core violations, 17 lazy-loaded images, 0 dependencies"/>
</div>

<div align="center">
<img src="./assets/b_how.svg" width="100%" alt="How It Works"/>
</div>

The page walks visitors through the service in three steps:

<div align="center">
<img src="./assets/steps.svg" width="100%" alt="How it works: 1 Tell us what you like, 2 Approve your weekly meal plan, 3 Receive meals at convenient time"/>
</div>

<img src="./assets/divider.svg" width="100%" alt=""/>

<div align="center">
<img src="./assets/b_page.svg" width="100%" alt="What's on the Page"/>
</div>

Sample content from the [live demo](https://omnifood-devender.netlify.app/), a fictional service:

<div align="center">
<img src="./assets/meals.svg" width="100%" alt="Sample meals: Japanese Gyozas and Avocado Salad"/>
<img src="./assets/pricing.svg" width="100%" alt="Pricing plans: Starter 399 dollars per month, Complete 649 dollars per month"/>
</div>

<img src="./assets/divider.svg" width="100%" alt=""/>

<div align="center">
<img src="./assets/b_features.svg" width="100%" alt="Features"/>
</div>

| | |
|---|---|
| 📱 **Fully responsive** | 5 breakpoints from 1344px down to 320px, with a mobile-first nav overlay |
| ♿ **Accessible** | Skip link, landmarks, live `aria-expanded` on the menu button, labelled icon-only links, visible focus rings, `prefers-reduced-motion` support |
| 🎨 **WCAG 2.1 AA palette** | 0 automated violations (axe-core) |
| ⚡ **No layout shift** | Every image ships `width` / `height`; 17 below-the-fold images are lazy-loaded |
| 📌 **Sticky header** | Driven by `IntersectionObserver`, with smooth in-page scrolling |
| 📲 **PWA-ready** | Web manifest, icons and theme colour |
| ✉️ **Netlify-ready signup form** | Native HTML validation and autocomplete |

<img src="./assets/divider.svg" width="100%" alt=""/>

<div align="center">
<img src="./assets/b_stack.svg" width="100%" alt="Tech Stack"/>
</div>

| Layer | Choice |
|---|---|
| Markup | Semantic HTML5 |
| Styling | Plain CSS: no custom properties, `rem`-based fluid type scale (`62.5%` root) |
| Layout | CSS Grid + Flexbox |
| Behaviour | Vanilla JS (ES2020), no libraries |
| Icons | Ionicons 5.4 (CDN) |
| Font | Rubik (Google Fonts) |

<img src="./assets/divider.svg" width="100%" alt=""/>

<div align="center">
<img src="./assets/b_structure.svg" width="100%" alt="Project Structure"/>
</div>

```text
Omni_Food/
├── index.html              # whole page
├── manifest.webmanifest    # PWA metadata
├── css/
│   ├── general.css         # reset, typography, grid, buttons, utilities
│   ├── style.css           # section-by-section styling
│   └── queries.css         # media queries + legacy flex-gap fallbacks
├── js/
│   └── script.js           # year, mobile nav, smooth scroll, sticky header
└── img/                    # hero, app screens, meals, customers, gallery, logos
```

<div align="center">
<img src="./assets/b_local.svg" width="100%" alt="Run Locally"/>
</div>

<div align="center">
<img src="./assets/terminal.svg" width="100%" alt="Run locally terminal animation"/>
</div>

No tooling required. Open `index.html` in a browser.

For a local server (recommended, so the manifest and relative paths behave exactly as in production):

```bash
git clone https://github.com/JDevender007/Omni_Food.git
cd Omni_Food
python -m http.server 8000
# then visit http://localhost:8000
```

<img src="./assets/divider.svg" width="100%" alt=""/>

<div align="center">
<img src="./assets/b_responsive.svg" width="100%" alt="Responsive Breakpoints"/>
</div>

<div align="center">
<img src="./assets/responsive.svg" width="100%" alt="Layouts reflow at five breakpoints"/>
</div>

| Width | Layout |
|---|---|
| ≤ 84em (1344px) | Hero capped at 120rem, gallery 2 columns |
| ≤ 75em (1200px) | Root font 56.25%, tighter gaps |
| ≤ 59em (944px) | Single-column hero, full-screen mobile nav |
| ≤ 44em (704px) | 2-column grids, stacked footer |
| ≤ 34em (544px) | Everything single column |

<div align="center">
<img src="./assets/b_form.svg" width="100%" alt="Signup Form"/>
</div>

The form posts to Netlify Forms (`data-netlify="true"`, hidden `form-name`), and the [live demo](https://omnifood-devender.netlify.app/) is hosted on Netlify. On any other host it will POST and fail. Replace it with your own endpoint, or delete the `method` / `data-netlify` attributes to fall back to a plain form.

<img src="./assets/divider.svg" width="100%" alt=""/>

<div align="center">
<img src="./assets/b_a11y.svg" width="100%" alt="Accessibility"/>
</div>

Audited with axe-core 4.10.2 (desktop 1440px and mobile 390px): **0 violations**.

- Skip-to-content link as the first tab stop
- One `h1`, section `h2`s, card `h3`s, with no skipped levels
- All controls have accessible names; decorative icons are `aria-hidden`
- Mobile menu: `aria-expanded` state, closes on Escape, returns focus, locks page scroll only while open
- Smooth scrolling respects `prefers-reduced-motion`
- Contrast-safe accent (`#b45309`) chosen for text and buttons; brand orange (`#e67e22`) is kept for decorative surfaces

<div align="center">
<img src="./assets/b_notes.svg" width="100%" alt="Engineering Notes"/>
</div>

<div align="center">
<img src="./assets/fixes.svg" width="100%" alt="Seven fixes applied on top of the course version"/>
</div>

<details>
<summary><b>Details of each fix</b></summary>

<br/>

Fixes applied on top of the course version:

1. `tel:` / `mailto:` links were being `preventDefault()`-ed by the global anchor handler
2. Invalid `letter-spacing: 0.75` (unitless) in the pricing card
3. Mobile menu had no accessible name or state, and scrolled the page behind it
4. Anchor targets landed under the fixed header, fixed with `scroll-padding-top`
5. Lazy images reserved 0px, so anchor offsets drifted by 252px; fixed with `width` / `height` plus `img { width: auto; height: auto }`
6. Netlify form needed `method="POST"` and the hidden `form-name` field
7. Incomplete web manifest (no name, `start_url`, `display`), so the site was not installable

</details>

<div align="center">
<img src="./assets/b_limits.svg" width="100%" alt="Known Limitations"/>
</div>

- Ionicons and Rubik load from CDNs, so the site degrades (no icons, fallback font) if offline
- Only the hero image ships WebP/AVIF; gallery and meal photos are still JPEG
- Form submission requires Netlify (or your own endpoint)

<img src="./assets/divider.svg" width="100%" alt=""/>

<div align="center">
<img src="./assets/b_credits.svg" width="100%" alt="Credits"/>
</div>

- Design and original project: **Jonas Schmedtmann**, _Build Responsive Real-World Websites with HTML & CSS_
- Icons: [Ionicons](https://ionicons.com/) · Font: [Rubik](https://fonts.google.com/specimen/Rubik)
- Photography: course assets / Unsplash

<div align="center">
<img src="./assets/b_author.svg" width="100%" alt="Author"/>
</div>

**Devender J** · [GitHub](https://github.com/JDevender007) · [LinkedIn](https://www.linkedin.com/in/devender-j)

<div align="center">
<img src="./assets/b_license.svg" width="100%" alt="License"/>
</div>

MIT. Add a `LICENSE` file to make this explicit.
