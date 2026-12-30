# Day 8 Notes – Accessibility & Performance Basics

## Audit & Specific Fixes (5+)
1. **Skip to Main Content Link (`.skip-link`)**: Added at the top of `<body>` so keyboard-only users can bypass the header navigation and jump directly to `#main-content`.
2. **Menu Filter Hover Contrast (`.filter-btn:hover`)**: Changed hover text/background from `#E58A3A` on `#F7F5F0` (below 4.5:1) to `#F7F5F0` on `#172B4D` (~13.3:1), meeting WCAG AA.
3. **ARIA Pressed State (`aria-pressed`)**: Added `aria-pressed="true/false"` to `.filter-btn` buttons and updated it in `js/main.js` so screen readers announce the active filter.
4. **Hero CTA Keyboard Focus (`#hero-reserve-btn`)**: Connected the Hero "Reserve a Table" button to scroll to `#booking` and move keyboard focus to `#guest-name`.
5. **SEO & Meta Tags (`index.html`)**: Verified `<title>` and `<meta name="viewport">`, and added a 155-character `<meta name="description">`.
6. **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Disabled smooth scrolling and animations for users with motion sensitivity.

## WCAG AA Contrast Summary
- `#F7F5F0` on `#172B4D` (Header, Hero, Footer, Filter hover): **~13.3:1** (Passes AAA)
- `#172B4D` on `#F7F5F0` (Body, Menu cards, Labels): **~13.3:1** (Passes AAA)
- `#172B4D` on `#E58A3A` (Primary CTA, Active filter, Submit): **~5.6:1** (Passes AA)
- `#B42318` on `#F7F5F0` (Form error messages): **~6.0:1** (Passes AA)

## Image Optimization
- No `<img>` elements or external images exist in `index.html`, and `images/` is empty; therefore, image compression is **not applicable**.
