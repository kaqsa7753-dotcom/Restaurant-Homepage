// Interactive Menu Category Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const selectedFilter = button.dataset.filter;

        // Update active button state
        filterButtons.forEach((btn) => btn.classList.remove('active'));
        button.classList.add('active');

        // Show or hide menu cards based on category
        menuCards.forEach((card) => {
            const cardCategory = card.dataset.category;
            if (selectedFilter === 'all' || cardCategory === selectedFilter) {
                card.classList.remove('is-hidden');
            } else {
                card.classList.add('is-hidden');
            }
        });
    });
});
