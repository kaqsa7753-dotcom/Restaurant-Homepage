# Final Delivery Note – Saffron & Olive Restaurant Homepage

The **Saffron & Olive** website is a responsive, accessible front-end homepage for a fictional Mediterranean restaurant in Karachi.
Its responsive design adapts cleanly from a 3-column desktop layout (`1440px`) to a 2-column tablet grid (`768px`) and a 1-column mobile layout (`390px`) with zero horizontal overflow.
The Menu Highlights section displays six dishes priced in PKR, paired with interactive `All`, `Starters`, `Mains`, and `Desserts` category filters.
A responsive **Book a Table** form collects guest name, phone number, booking date, guest count (1–12), and an optional special note.
Client-side JavaScript validates every required field, shows accessible error messages, and displays a front-end confirmation summary with a reset button (no backend or real booking is made).
Accessibility improvements include a skip-to-main-content link, WCAG AA colour contrast, `aria-pressed` filter states, `aria-invalid` form errors, and `prefers-reduced-motion` support.
Through this project, I strengthened my JavaScript skills in DOM selection, event listeners, dataset attributes, and modular form validation.
In **Week 1**, I learned semantic HTML5 structure, CSS custom properties, Flexbox navigation and card alignment, CSS Grid layouts, and mobile-first responsive breakpoints.
In **Week 2**, I learned interactive UI filtering, accessible form validation, WCAG AA contrast auditing, performance basics, and systematic code refactoring.
All final Playwright functional tests, keyboard checks, and desktop/mobile screenshots passed with zero JavaScript or browser console errors.

**Next Steps:** With one more week, I would (1) add optimized WebP food photography with descriptive `alt` text into `images/`, (2) connect the booking form to a real backend API or serverless endpoint for persistent reservations, and (3) add a collapsible mobile hamburger menu with focus-trap support for even cleaner small-screen navigation.
