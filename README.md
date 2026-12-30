# Restaurant Homepage - Day 2 Assignment

## Design System

### Colours
The palette is intentionally limited to three colours defined as CSS variables in `:root`:
- **Primary (`#172B4D`, Deep Navy):** Used for the header, hero background, footer, and primary body text to convey a refined, trustworthy dining brand.
- **Accent (`#E58A3A`, Warm Orange):** Used for the primary call-to-action button, hover states, and keyboard focus outlines to draw attention to interactive elements.
- **Neutral (`#F7F5F0`, Off-White):** Used for the page background and light text on dark surfaces, providing comfortable contrast without harsh pure white.

### Typography
- **Font Family:** A single clean system font stack (`system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`) for fast loading and native legibility.
- **Type Scale:** Clear hierarchy from the responsive hero heading (`clamp(2.25rem, 4vw, 3.25rem)`) down to section headings (`1.75rem`), item headings (`1.25rem`), and body/navigation text (`1rem`).

### Spacing System
Consistent spacing tokens (`--space-xs` through `--space-2xl`) in `:root` control section padding, navigation gaps, and vertical rhythm between headings, paragraphs, and buttons.

## Layout Architecture (Day 3: Flexbox & CSS Grid)
- **CSS Grid (`.menu-grid`)**: Used for the Menu Highlights section to create a balanced 3-column desktop layout (`grid-template-columns: repeat(3, 1fr)`) with consistent spacing.
- **Flexbox (`header` & `nav ul`)**: Used in the header to position the restaurant wordmark on the left and navigation links on the right with even spacing.
- **Flexbox (`.menu-card`)**: Used inside each menu card (`flex-direction: column` with `flex: 1` on `.menu-desc`) so the price always stays aligned at the bottom regardless of description length, without fixed heights or hacky margins.

## Responsive Design (Day 4)
- **Breakpoints**:
  - **Desktop (`> 768px`)**: 3-column menu grid, horizontal header with wordmark on the left and navigation links on the right.
  - **Tablet (`<= 768px`)**: 2-column menu grid, stacked header with wrapped navigation links, and adjusted section padding.
  - **Mobile (`<= 480px`)**: 1-column menu grid, full-width vertically stacked navigation links with `44px` minimum tap targets, scaled hero typography, and a `44px+` minimum height CTA button.
- **Testing Widths**: Designed and checked for `1440px` (desktop), `768px` (tablet), `480px` (mobile), and `360px` (small mobile) with zero horizontal overflow.

## Interactive Menu Filter (Day 6)
- **Category Buttons**: `All`, `Starters`, `Mains`, and `Desserts` buttons above the menu grid.
- **JavaScript (`js/main.js`)**: Linked with `defer` in `index.html`; uses `addEventListener` and `data-category` / `data-filter` attributes to filter cards instantly without page reloads and highlight the active button.

## Table Booking Form & Validation (Day 7)
- **Form (`#booking-form`)**: Collects Full Name, Phone Number (`tel`), Booking Date (`date`), Number of Guests (`1–12`), and an optional Special Note.
- **Client-Side Validation (`js/main.js`)**: Validates all required fields on submit, prevents invalid submission, displays accessible `aria-describedby` / `aria-invalid` error messages, clears errors on input, and shows a confirmation summary with a reset option.

## Accessibility & Performance (Day 8)
- **Keyboard Navigation**: Includes a skip-to-main-content link, visible `:focus-visible` outlines, and `aria-pressed` states on menu filter buttons.
- **WCAG AA Contrast**: All text/background pairs (including hover states, form errors, and buttons) meet or exceed 4.5:1 contrast.
- **Performance**: Uses a native system font stack, `defer` script loading, and `prefers-reduced-motion` support.

## Code Review & Refactoring (Day 9)
- Consolidated `:root` colour tokens (`--color-surface`, `--color-error`), `.is-hidden` utility, and shared button hover rules in `css/style.css`.
- Refactored `js/main.js` with clearer variable names, `classList.toggle`, and a `fieldValidators` array while preserving all Day 1–8 features. See `docs/DAY9-REVIEW.md` for details.

## Semantic HTML Choices
- `<header>` & `<nav>`: Groups the restaurant brand title and primary navigation links for clear landmark navigation.
- `<main>`: Wraps the core page content so screen readers can jump directly past the header.
- `<section>`: Separates distinct thematic areas (Hero, About Us, Menu Highlights, Opening Hours).
- `<article>`: Represents each standalone menu highlight item with its own heading and description.
- `<footer>`: Contains the restaurant name, contact details, and copyright notice.
