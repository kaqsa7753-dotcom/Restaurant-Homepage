# Day 6 Notes – Interactive Menu Category Filter

## How Category Filtering Works
Each menu card in `index.html` has a `data-category` attribute (`starters`, `mains`, or `desserts`), and each filter button has a matching `data-filter` attribute (`all`, `starters`, `mains`, or `desserts`).

## How JavaScript Detects Clicks
In `js/main.js`, we select all `.filter-btn` elements and attach a `click` event listener to each button using `addEventListener('click', ...)`. When a user clicks a button, JavaScript reads its `button.dataset.filter` value without reloading the page.

## How Cards Are Shown and Hidden
JavaScript loops through every `.menu-card` and compares its `card.dataset.category` to the selected filter. If the filter is `'all'` or matches the card's category, the `is-hidden` class is removed; otherwise, `is-hidden` (`display: none;`) is added.

## How the Active Button Is Highlighted
When a button is clicked, JavaScript removes the `active` class from all filter buttons and adds `active` only to the clicked button, which styles it with the warm orange accent background.
