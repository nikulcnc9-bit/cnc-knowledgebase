---
title: HTML Design System Template
description: Reusable Figma-based worksheet for documenting an HTML project's design system.
sidebar_position: 1
pagination_prev: figma-design-standards/figma-design-standards-guide
pagination_next: html/blog-heading-tag-guidelines
---

# [Project Name] — Design System
<!-- Replace [Project Name] with your actual project name -->

> **How to use this file**
> 1. Open your Figma file and extract every value listed below (colors, fonts, spacing, etc.)
> 2. Fill in the tables — do **not** invent values; every entry must come from Figma
> 3. Use this document as the single source of truth when writing HTML/CSS
> 4. AI agents working on this project must **read this file first** before writing any code

---

## Figma Extraction Checklist

Before writing a single line of code, confirm you have extracted:

- [ ] Color palette (all hex/rgba values from Styles panel)
- [ ] Font families, weights, and sizes (from Text Styles panel)
- [ ] Spacing / padding values (from Auto Layout or frame properties)
- [ ] Border radius values
- [ ] Shadow styles
- [ ] Breakpoints / responsive frames
- [ ] Component inventory (buttons, cards, inputs, nav, etc.)
- [ ] Icon system (SVG, icon font, or image sprite?)
- [ ] Grid / layout system (columns, gutters, max-width)
- [ ] Animation / transition specs (if any)

---

## 1. Project Structure

```
[project-root]/
├── index.html                  ← Homepage
├── [page-name].html            ← Additional pages (one file per page)
│
├── css/
│   ├── variables.css           ← ALL design tokens (colors, fonts, spacing, radius, shadows)
│   ├── reset.css               ← Minimal CSS reset
│   ├── base.css                ← Global element defaults (body, h1-h6, p, a, img)
│   ├── common.css              ← Reusable cross-section classes (container, buttons, cards, flex utils)
│   ├── header.css              ← Header / navigation
│   ├── footer.css              ← Footer
│   └── [section-name].css     ← One CSS file per page section
│
├── js/
│   ├── header.js               ← Mobile menu toggle
│   ├── scroll.js               ← Scroll-based header hide + back-to-top
│   └── [behaviour].js         ← One JS file per interactive behaviour
│
├── images/
│   ├── icons/                  ← Individual SVG icons
│   ├── logos/                  ← Brand / partner logos
│   └── [section]/             ← Images grouped by section
│
└── fonts/                      ← Self-hosted web fonts (woff2 preferred)
```

### Key conventions

| Concept | Convention |
|---------|-----------|
| One CSS file per section | `css/{section-name}.css` |
| One JS file per behaviour | `js/{behaviour-name}.js` |
| No build step | Plain CSS + plain JS — no bundler, no preprocessor |
| CSS load order | variables -> reset -> base -> common -> [section files] -> fonts |
| JS loaded at end of body | `<script src="js/..." defer></script>` |
| Images near their section | `images/{section}/` |
| Icons as individual SVGs | `images/icons/{icon-name}.svg` |

---

## 2. Page Structure

### Common page skeleton

Every page follows this structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Page Title — [Project Name]</title>
    <meta name="description" content="...">
    <!-- CSS: variables -> reset -> base -> common -> section files -> fonts -->
    <link rel="stylesheet" href="css/variables.css">
    <link rel="stylesheet" href="css/reset.css">
    <link rel="stylesheet" href="css/base.css">
    <link rel="stylesheet" href="css/common.css">
    <link rel="stylesheet" href="css/header.css">
    <!-- page-specific section CSS files -->
    <link rel="stylesheet" href="css/footer.css">
    <link rel="stylesheet" href="css/fonts.css">
</head>
<body>

    <!-- Header -->
    <header class="header-section">...</header>

    <main>
        <!-- Hero section -->
        <!-- Content sections -->
        <!-- CTA section -->
    </main>

    <!-- Footer -->
    <footer class="footer-section">...</footer>

    <!-- Back to top -->
    <button class="back-to-top" type="button" data-back-to-top aria-label="Back to top">
        <span aria-hidden="true">&uarr;</span>
    </button>

    <!-- JS: global first, then page-specific -->
    <script src="js/header.js" defer></script>
    <script src="js/scroll.js" defer></script>
</body>
</html>
```

### Section comment block (use before every section)

```html
<!-- =========================================================
     SECTION   Section Name
     CSS       css/section-name.css
     SHARED    .component-a, .component-b
     USED ON   which pages
     ========================================================= -->
```

---

## 3. Colors

> Source: Figma -> Design panel -> Local Styles -> Color Styles
> Fill every color below from Figma. NEVER hard-code hex values in CSS.

### Primary / Brand

| Token | Hex | Figma Style Name | Usage |
|-------|-----|-----------------|-------|
| `--color-primary` | `#______` | [Figma name] | Main brand color, primary buttons |
| `--color-primary-hover` | `#______` | [Figma name] | Hover state of primary |
| `--color-primary-light` | `#______` | [Figma name] | Tinted backgrounds, badges |
| `--color-secondary` | `#______` | [Figma name] | Secondary brand accent |

### Neutral / Ink

| Token | Hex | Figma Style Name | Usage |
|-------|-----|-----------------|-------|
| `--color-ink-900` | `#______` | [Figma name] | Darkest text / headings |
| `--color-ink-700` | `#______` | [Figma name] | Body text |
| `--color-ink-500` | `#______` | [Figma name] | Secondary / muted text |
| `--color-ink-300` | `#______` | [Figma name] | Disabled / placeholder |
| `--color-ink-100` | `#______` | [Figma name] | Hairlines, dividers |
| `--color-ink-50`  | `#______` | [Figma name] | Light tinted backgrounds |

### Surface

| Token | Hex | Figma Style Name | Usage |
|-------|-----|-----------------|-------|
| `--color-white`   | `#ffffff` | — | Page background, cards |
| `--color-surface` | `#______` | [Figma name] | Alternate section background |

### Border

| Token | Hex | Figma Style Name | Usage |
|-------|-----|-----------------|-------|
| `--color-border` | `#______` | [Figma name] | Card borders, section hairlines |
| `--color-border-focus` | `#______` | [Figma name] | Form input focus ring |

### Semantic / Functional

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-success` | `#______` | Success states |
| `--color-warning` | `#______` | Warning states |
| `--color-error`   | `#______` | Error / destructive |
| `--color-info`    | `#______` | Informational |

---

## 4. Fonts

> Source: Figma -> Design panel -> Local Styles -> Text Styles

### Font families

| Role | Family | Variable | Source |
|------|--------|----------|--------|
| **Display / Headings** | [Font Name] | `--font-display` | [Google Fonts / self-hosted] |
| **Body / UI** | [Font Name] | `--font-primary` | [Google Fonts / self-hosted] |
| **Mono / Code** | [Font Name] | `--font-mono` | [Google Fonts / self-hosted] |

### Font weights in use

| Token | Value | Where used |
|-------|-------|-----------|
| `--font-weight-regular` | 400 | Body copy |
| `--font-weight-medium` | 500 | Labels, meta |
| `--font-weight-semibold` | 600 | Subheadings, buttons |
| `--font-weight-bold` | 700 | Headings, CTAs |
| `--font-weight-extrabold` | 800 | Display headings (if used) |

---

## 5. Typography Scale

> Source: Figma Text Styles. Measure every style exactly.

### Headings

| Level | Size | Weight | Line-height | Letter-spacing | Family |
|-------|------|--------|-------------|----------------|--------|
| **H1** | `__px` | __ | `__` | `__em` | [Display/Primary] |
| **H2** | `__px` | __ | `__` | `__em` | [Display/Primary] |
| **H3** | `__px` | __ | `__` | `__em` | [Display/Primary] |
| **H4** | `__px` | __ | `__` | `__em` | [Display/Primary] |
| **H5** | `__px` | __ | `__` | `__em` | [Display/Primary] |
| **H6** | `__px` | __ | `__` | `__em` | [Display/Primary] |

### Body text

| Style | Size | Weight | Line-height | Usage |
|-------|------|--------|-------------|-------|
| Body XL | `__px` | __ | `__` | Large intro paragraphs |
| Body | `__px` | __ | `__` | Default paragraph |
| Body SM | `__px` | __ | `__` | Small copy, captions |
| Label | `__px` | __ | `__` | Form labels, meta |
| Caption | `__px` | __ | `__` | Timestamps, footnotes |
| Eyebrow | `__px` | __ | `__` | Section labels above headings |

### Responsive type scale

| Breakpoint | H1 | H2 | H3 | Body |
|-----------|-----|-----|-----|------|
| Desktop (> 1199px) | `__px` | `__px` | `__px` | `__px` |
| Laptop (&lt;= 1199px) | `__px` | `__px` | `__px` | `__px` |
| Tablet (&lt;= 991px) | `__px` | `__px` | `__px` | `__px` |
| Mobile (&lt;= 767px) | `__px` | `__px` | `__px` | `__px` |

---

## 6. Spacing Scale

> Source: Figma Auto Layout gap and padding values.

| Token | Value | Where used |
|-------|-------|-----------|
| `--space-xs` | `__px` | Icon gaps, badge padding |
| `--space-sm` | `__px` | Tight element gaps |
| `--space-md` | `__px` | Card padding, form gaps |
| `--space-lg` | `__px` | Section inner spacing |
| `--space-xl` | `__px` | Between major elements |
| `--space-2xl` | `__px` | Section padding (mobile) |
| `--space-3xl` | `__px` | Section padding (desktop) |

### Section padding

| Breakpoint | --section-padding |
|-----------|-------------------|
| Desktop | `__px` |
| Laptop (&lt;= 1199px) | `__px` |
| Tablet (&lt;= 991px) | `__px` |
| Mobile (&lt;= 767px) | `__px` |

---

## 7. Grid & Layout

### Container

| Property | Value |
|----------|-------|
| **Class** | `.container` |
| **Max width** | `____px` (--container-width) |
| **Width** | `100%` |
| **Centering** | `margin-inline: auto` |
| **Desktop padding** | `__px` (--container-padding) |
| **Tablet padding** | `__px` |
| **Mobile padding** | `__px` |

> Rule: Only ONE .container class exists. Do not create wide/narrow variants.
> For narrower content, set max-width on the content element directly.

### Flex utilities

| Class | Rule |
|-------|------|
| `.flex` | `display: flex` |
| `.flex-column` | `flex-direction: column` |
| `.flex-wrap` | `flex-wrap: wrap` |
| `.flex-center` | `align-items: center` |
| `.flex-start` | `align-items: flex-start` |
| `.flex-between` | `justify-content: space-between` |
| `.flex-middle` | `justify-content: center` |

---

## 8. Border Radius

> Source: Inspect Figma frames/components for corner radius.

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-xs` | `__px` | Tags, badges |
| `--radius-sm` | `__px` | Buttons, inputs |
| `--radius-md` | `__px` | Small cards |
| `--radius-lg` | `__px` | Main cards, dropdowns |
| `--radius-xl` | `__px` | Large panels, modals |
| `--radius-pill` | `999px` | Pills, circular buttons |

---

## 9. Shadows

> Source: Figma -> Design panel -> Effects on components.

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-xs` | `0 1px __px rgba(0,0,0,0.__)` | Subtle lift |
| `--shadow-sm` | `0 2px __px rgba(0,0,0,0.__)` | Cards at rest |
| `--shadow-md` | `0 4px __px rgba(0,0,0,0.__)` | Cards on hover |
| `--shadow-lg` | `0 8px __px rgba(0,0,0,0.__)` | Modals, dropdowns |

---

## 10. Buttons

> Source: Inspect every button component variant in Figma.

### Variants

| Class | Background | Text | Border | Hover |
|-------|-----------|------|--------|-------|
| `.btn-primary` | `--color-primary` | white | none | `--color-primary-hover` |
| `.btn-secondary` | white | `--color-primary` | 1.5px solid | invert |
| `.btn-ghost` | transparent | `--color-ink-700` | 1.5px solid | bg ink |
| `.btn-white` | white | `--color-ink-900` | none | `--color-ink-50` |

### Sizes

| Class | Min-height |
|-------|-----------|
| `.btn-sm` | `__px` |
| `.btn` (default) | `__px` |
| `.btn-lg` | `__px` |

---

## 11. Breakpoints

> Rule: Use ONLY these four breakpoints. Do not add new ones.

| Name | Max-width | Key changes |
|------|-----------|-------------|
| **Laptop** | `1199px` | Reduced font sizes, tighter gaps |
| **Tablet** | `991px` | Columns stack, mobile menu appears |
| **Mobile** | `767px` | Single column, full-width buttons |
| **Small Mobile** | `575px` | Final size adjustments |

### Media query order in CSS files

```css
/* ---------- Laptop <= 1199px ---------- */
@media (max-width: 1199px) { ... }

/* ---------- Tablet <= 991px ---------- */
@media (max-width: 991px) { ... }

/* ---------- Mobile <= 767px ---------- */
@media (max-width: 767px) { ... }

/* ---------- Small Mobile <= 575px ---------- */
@media (max-width: 575px) { ... }
```

---

## 12. Existing Sections

### 12.1 Header
| Property | Value |
|----------|-------|
| **Files** | `css/header.css`, `js/header.js`, `js/scroll.js` |
| **Main class** | `.header-section` |
| **Sub-elements** | `.header-section-ticker`, `.header-section-masthead`, `.header-section-navstrip` |
| **Behaviour** | Fixed top masthead, ticker status strip, 11-beat quick navigation |

### 12.2 Flash Banner
| Property | Value |
|----------|-------|
| **File** | `css/flash-banner.css` |
| **Main class** | `.flash-section` |
| **Sub-elements** | `.flash-section-dispatch`, `.flash-section-metrics` |
| **Layout** | Horizontal flex strip with live impact statistics |

### 12.3 Hero & Lead Intelligence
| Property | Value |
|----------|-------|
| **File** | `css/hero.css` |
| **Main class** | `.hero-section` |
| **Layout** | 7-col lead dossier card + 5-col executive watchlist and logistics ad |
| **Background** | `--color-white` with dark editorial lead card |

### 12.4 Topics & Taxonomy
| Property | Value |
|----------|-------|
| **File** | `css/topics.css` |
| **Main class** | `.topics-section` |
| **Layout** | 9-beat taxonomy pill grid + featured Clean Transition partner card |
| **Background** | `--color-ink-50` |

### 12.5 Latest Articles & Wire
| Property | Value |
|----------|-------|
| **File** | `css/latest-articles.css` |
| **Main class** | `.latest-section` |
| **Layout** | 3-col magazine card grid + full-width editorial sponsor banner |
| **Background** | `--color-white` |

### 12.6 Multimedia Broadcast Suite
| Property | Value |
|----------|-------|
| **File** | `css/broadcast.css` |
| **Main class** | `.broadcast-section` |
| **Layout** | 7-col 16:9 spotlight video player + 5-col episode queue & app ad |
| **Background** | `--color-editorial-charcoal` |

### 12.7 Capital View & Financial Ledger
| Property | Value |
|----------|-------|
| **File** | `css/capital-view.css` |
| **Main class** | `.capital-section` |
| **Layout** | 5-col visual SVG sparkline revenue tracker + 7-col financial stories & advisory |
| **Background** | `--color-white` |

### 12.8 Dedicated Advertising & Campaign Solutions
| Property | Value |
|----------|-------|
| **File** | `css/advertising.css` |
| **Main class** | `.advertising-section` |
| **Layout** | 7-col C-suite outreach pitch + 5-col campaign case study card |
| **Background** | Dark petroleum gradient with warm glow |

### 12.9 Editorial Newsroom & Masthead
| Property | Value |
|----------|-------|
| **File** | `css/newsroom.css` |
| **Main class** | `.newsroom-section` |
| **Layout** | Investigative statement + 4 contributing analysts roster + research fellowship |
| **Background** | `--color-ink-50` with surface cream card |

### 12.10 Comprehensive Footer
| Property | Value |
|----------|-------|
| **File** | `css/footer.css` |
| **Main class** | `.footer-section` |
| **Layout** | 4-col brand info, 2-col beats, 2-col broadcast, 4-col newsletter form + city bar |
| **Background** | `--color-editorial-charcoal` |

---

## 13. CSS Architecture Rules

---

### CSS Selector Targeting — Parent > Child > Inner-Child

This is the **core rule** of how all CSS is written in this project.
Every rule must be scoped from the outermost section class down.

#### The 3-level pattern

```
Level 1 — Parent      →  `.{section}-section`
Level 2 — Child       →  `.{section}-section-wrapper`  /  `.{section}-section-{child}`
Level 3 — Inner child →  `.{section}-section-{child}` `.{section}-section-{grandchild}`
Level 4 — Element     →  `.{section}-section-{child} h2`  /  `p`  /  `img`  /  `a`
```

#### Full example — "intro" section

**HTML:**
```html
<section class="intro-section">
    <div class="container">
        <div class="intro-section-wrapper">

            <div class="intro-section-content">
                <div class="intro-section-eyebrow">EYEBROW</div>
                <h2>Section Heading</h2>
                <div class="intro-section-text">
                    <p>Body paragraph text here.</p>
                </div>
                <ul class="intro-section-list">
                    <li class="intro-section-list-item">First item</li>
                    <li class="intro-section-list-item">Second item</li>
                </ul>
                <div class="intro-section-actions">
                    <a class="btn btn-primary" href="#">CTA &rarr;</a>
                </div>
            </div>

            <div class="intro-section-media">
                <figure class="intro-section-figure">
                    <img src="..." alt="..." loading="lazy">
                </figure>
            </div>

        </div>
    </div>
</section>
```

**CSS (in `css/intro.css`):**
```css
/* =========================================================
   Intro Section
   ========================================================= */

/* Level 1 — Parent (section root) */
.intro-section {
    background-color: var(--color-white);
    padding-block: var(--section-padding);
}

/* Level 2 — Child (wrapper / direct children) */
.intro-section .intro-section-wrapper {
    display: flex;
    align-items: center;
    gap: var(--space-xl);
}

.intro-section .intro-section-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
}

.intro-section .intro-section-media {
    flex: 1;
}

/* Level 3 — Inner child (grandchildren) */
.intro-section .intro-section-content .intro-section-eyebrow {
    font-size: var(--font-size-meta);
    font-weight: var(--font-weight-bold);
    color: var(--color-primary);
    text-transform: uppercase;
    letter-spacing: 0.08em;
}

.intro-section .intro-section-content .intro-section-text {
    /* wrapper div — not the <p> itself */
}

.intro-section .intro-section-content .intro-section-actions {
    display: flex;
    gap: var(--space-sm);
    flex-wrap: wrap;
}

.intro-section .intro-section-media .intro-section-figure {
    border-radius: var(--radius-lg);
    overflow: hidden;
}

/* Level 4 — HTML elements inside a scoped child */
.intro-section .intro-section-content h2 {
    color: var(--color-ink-900);
    /* base.css handles size — only override if this section needs a different size */
}

.intro-section .intro-section-content .intro-section-text p {
    color: var(--color-ink-500);
    font-size: var(--font-size-body);
    line-height: var(--line-height-relaxed);
}

.intro-section .intro-section-content .intro-section-list .intro-section-list-item {
    font-size: var(--font-size-body);
    color: var(--color-ink-700);
    padding-left: var(--space-md);
    position: relative;
}

.intro-section .intro-section-media .intro-section-figure img {
    width: 100%;
    height: auto;
    display: block;
}
```

---

#### Quick reference — selector depth rules

| Situation | Selector pattern |
|-----------|-----------------|
| Style the section background | `.my-section { }` |
| Style the wrapper layout | `.my-section .my-section-wrapper { }` |
| Style a direct child block | `.my-section .my-section-content { }` |
| Style an element inside a child | `.my-section .my-section-content h2 { }` |
| Style a grandchild block | `.my-section .my-section-content .my-section-text { }` |
| Style a `<p>` inside a grandchild | `.my-section .my-section-content .my-section-text p { }` |
| Style a list item | `.my-section .my-section-list .my-section-list-item { }` |
| Style a hover state | `.my-section .my-section-card:hover { }` |
| Style a modifier variant | `.my-section.my-section-dark { }` |
| Style a child inside a modifier | `.my-section.my-section-dark .my-section-content h2 { }` |

---

#### Modifier variants (dark / tinted / plain)

Add a modifier class to the **section root**, then re-scope all overrides:

```html
<!-- HTML -->
<section class="intro-section intro-section-dark">...</section>
```

```css
/* CSS */
.intro-section.intro-section-dark {
    background-color: var(--color-ink-900);
}

.intro-section.intro-section-dark .intro-section-wrapper h2 {
    color: var(--color-white);
}

.intro-section.intro-section-dark .intro-section-content .intro-section-text p {
    color: var(--color-text-inverse-muted);
}
```

---

#### State-based targeting (hover, focus, active)

```css
/* Card hover — target the card, not a child */
.my-section .my-section-card:hover {
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
}

/* Image zoom on card hover */
.my-section .my-section-card:hover .my-section-card-image img {
    transform: scale(1.04);
}

/* Link hover inside a card */
.my-section .my-section-card .my-section-card-title a:hover {
    color: var(--color-primary);
}

/* Button focus for accessibility */
.my-section .my-section-actions .btn:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
}
```

---

#### Responsive overrides — always at the end of the file

```css
/* ---------- Laptop <= 1199px ---------- */
@media (max-width: 1199px) {
    .intro-section .intro-section-wrapper {
        gap: var(--space-lg);
    }
}

/* ---------- Tablet <= 991px ---------- */
@media (max-width: 991px) {
    .intro-section .intro-section-wrapper {
        flex-direction: column;      /* stack columns */
    }
    .intro-section .intro-section-content h2 {
        font-size: 26px;
    }
}

/* ---------- Mobile <= 767px ---------- */
@media (max-width: 767px) {
    .intro-section .intro-section-content .intro-section-actions .btn {
        width: 100%;                 /* full-width buttons on mobile */
    }
}

/* ---------- Small Mobile <= 575px ---------- */
@media (max-width: 575px) {
    .intro-section .intro-section-content h2 {
        font-size: 22px;
    }
}
```

---

### NEVER do this

- ❌ Bare element selector in a section file: `h2 { color: red; }` — belongs in `base.css`
- ❌ Class on `<p>`: `<p class="my-text">` — wrap it in a `<div>` instead
- ❌ Class on `<h2>`: `<h2 class="section-title">` — style via `.my-section h2`
- ❌ Generic classes: `.wrapper`, `.content`, `.box` — prefix with section name
- ❌ BEM notation: `.my-section__content` or `.btn--primary`
- ❌ Hard-coded values: `color: #e8500a` — use `var(--color-primary)`
- ❌ New breakpoints outside the 4 established ones

### Naming pattern summary

```
.{section}-section                        ← Level 1: section root
.{section}-section-wrapper                ← Level 2: layout wrapper
.{section}-section-{child}               ← Level 2: named child block
.{section}-section-{child}-{descriptor}  ← Level 3: grandchild block
```

### Text wrapper pattern (always wrap, never class the `<p>`)
```html
<!-- Correct -->
<div class="text-prose">
    <p>This inherits prose styling from its wrapper.</p>
</div>

<!-- Wrong -->
<p class="text-prose">...</p>
```

---

## 14. JavaScript Architecture

### IIFE Pattern (use for every JS file)

```javascript
(function () {
    "use strict";
    var section = document.querySelector(".my-section");
    if (!section) return;

    // ... logic

}());
```

### Conventions

| Practice | Convention |
|----------|-----------|
| Variables | `var` (ES5) |
| DOM selection | `document.querySelector` / `querySelectorAll` |
| JS hooks | `data-*` attributes, never class-based |
| Accessibility | Check `prefers-reduced-motion`, use `aria-label` |
| Framework | Vanilla JS only |

---

## 15. Quick Reference — New Section Checklist

```
1. Create css/my-section.css
2. Scope ALL rules to .my-section (no bare element selectors)
3. Use only var(--token) values — no hard-coded px/hex
4. Write HTML with section comment block
5. Add `<link>` in `<head>`
6. Add `<script>` before `</body>` if JS needed
7. Test at 1440px / 1100px / 768px / 375px
8. Add section to Section 12 of this document
```

---

## 16. Page Inventory

| File | Page Title | Key Sections | Status |
|------|-----------|-------------|--------|
| `index.html` / `[page-name].html` | `[Project Name] — [Page Title]` | Header, hero, content sections, calls to action, footer | To be completed |

---

## 17. Libraries & Third-Party

| Library / Asset | Version | Purpose | Files |
|-----------------|---------|---------|-------|
| Self-hosted Sora font | Variable (400-800) | Display & Headings | `fonts/sora-*.woff2`, `css/fonts.css` |
| Self-hosted Outfit font | Variable (300-800) | Body & UI Copy | `fonts/outfit-*.woff2`, `css/fonts.css` |
| Self-hosted Material Symbols Outlined | Variable (100-700) | UI & Navigation Icons | `fonts/material-symbols-outlined.woff2`, `css/fonts.css` |
| External Libraries | None | — | Pure Vanilla CSS & Vanilla JS |

