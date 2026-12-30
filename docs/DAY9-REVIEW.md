# Day 9 Code Review & Refactoring

## Issues Found & Refactored

| Issue | Location | Before | After | Benefit |
| --- | --- | --- | --- | --- |
| Hardcoded error & surface colours | `css/style.css` (`.form-group input`, `.field-error`, `.booking-success`) | Repeated `#ffffff` and `#b42318` | Added `--color-surface` and `--color-error` in `:root` | Single source of truth for theme colours |
| Duplicate `.is-hidden` rules | `css/style.css` (`.menu-card.is-hidden`, `.booking-form.is-hidden`, `.booking-success.is-hidden`) | Three separate `display: none` rules | Single `.is-hidden { display: none; }` utility | Less CSS duplication |
| Duplicate hover declarations | `css/style.css` (`.filter-btn:hover`, `.btn-secondary:hover`) | Two identical hover blocks | Combined `.filter-btn:hover, .btn-secondary:hover` | Cleaner, DRY stylesheet |
| Repetitive validation wiring | `js/main.js` (booking form listeners & submit check) | 4 separate `addEventListener` calls + 4 boolean variables | `fieldValidators` array with `.forEach()` and `.every()` | Easier to add/update form fields |
| Short/unclear variable names | `js/main.js` (`btn`, `val`, `raw`, `count`) | Generic names without comments | `filterButton`, `trimmedName`, `selectedDate`, `guestCount` + comments | Improved readability |

## Intentionally Left Unchanged
- All Day 1–8 HTML landmarks, IDs, `aria-*` attributes, and copy in `index.html`.
- All visual design tokens, breakpoints (`768px`, `480px`), and layout rules.
