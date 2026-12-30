// Hero Reserve CTA: scroll smoothly to booking form and focus first input
const heroReserveBtn = document.getElementById('hero-reserve-btn');
if (heroReserveBtn) {
    heroReserveBtn.addEventListener('click', () => {
        const bookingSection = document.getElementById('booking');
        const guestNameInput = document.getElementById('guest-name');
        if (bookingSection) bookingSection.scrollIntoView();
        if (guestNameInput) guestNameInput.focus({ preventScroll: true });
    });
}

// Interactive Menu Category Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const selectedFilter = button.dataset.filter;

        // Update active button state and aria-pressed for screen readers
        filterButtons.forEach((filterButton) => {
            filterButton.classList.remove('active');
            filterButton.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');

        // Toggle .is-hidden class instead of inline styles to keep CSS in control
        menuCards.forEach((card) => {
            const matchesCategory = selectedFilter === 'all' || card.dataset.category === selectedFilter;
            card.classList.toggle('is-hidden', !matchesCategory);
        });
    });
});

// ==========================================================================
// Table Booking Form Validation (Day 7)
// ==========================================================================
const bookingForm = document.getElementById('booking-form');
const bookingSuccess = document.getElementById('booking-success');
const bookingSummary = document.getElementById('booking-summary');
const newBookingBtn = document.getElementById('new-booking-btn');

if (bookingForm) {
    const nameInput = document.getElementById('guest-name');
    const phoneInput = document.getElementById('guest-phone');
    const dateInput = document.getElementById('booking-date');
    const guestsInput = document.getElementById('guest-count');

    const setError = (input, message) => {
        const errorEl = document.getElementById(`${input.id}-error`);
        if (message) {
            input.setAttribute('aria-invalid', 'true');
            if (errorEl) errorEl.textContent = message;
        } else {
            input.removeAttribute('aria-invalid');
            if (errorEl) errorEl.textContent = '';
        }
    };

    const getTodayString = () => {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const validateName = () => {
        const trimmedName = nameInput.value.trim();
        if (!trimmedName) {
            setError(nameInput, 'Please enter your full name.');
            return false;
        }
        setError(nameInput, '');
        return true;
    };

    const validatePhone = () => {
        const trimmedPhone = phoneInput.value.trim();
        const digitsOnly = trimmedPhone.replace(/\D/g, '');
        const hasValidChars = /^[+\d\s()-]+$/.test(trimmedPhone);
        if (!trimmedPhone || !hasValidChars || digitsOnly.length < 7 || digitsOnly.length > 15) {
            setError(phoneInput, 'Please enter a valid phone number (7–15 digits).');
            return false;
        }
        setError(phoneInput, '');
        return true;
    };

    const validateDate = () => {
        const selectedDate = dateInput.value;
        if (!selectedDate) {
            setError(dateInput, 'Please select a booking date.');
            return false;
        }
        // ISO YYYY-MM-DD strings compare lexicographically in chronological order
        if (selectedDate < getTodayString()) {
            setError(dateInput, 'Booking date cannot be in the past.');
            return false;
        }
        setError(dateInput, '');
        return true;
    };

    const validateGuests = () => {
        const rawGuests = guestsInput.value.trim();
        const guestCount = Number(rawGuests);
        if (!rawGuests || !Number.isInteger(guestCount) || guestCount < 1 || guestCount > 12) {
            setError(guestsInput, 'Please enter between 1 and 12 guests.');
            return false;
        }
        setError(guestsInput, '');
        return true;
    };

    // Pair each required input with its validator to avoid repetitive listener/submit code
    const fieldValidators = [
        { input: nameInput, eventName: 'input', validate: validateName },
        { input: phoneInput, eventName: 'input', validate: validatePhone },
        { input: dateInput, eventName: 'change', validate: validateDate },
        { input: guestsInput, eventName: 'input', validate: validateGuests }
    ];

    fieldValidators.forEach(({ input, eventName, validate }) => {
        input.addEventListener(eventName, validate);
    });

    bookingForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const allValid = fieldValidators.every(({ validate }) => validate());
        if (!allValid) {
            return;
        }

        bookingSummary.textContent = `Thank you, ${nameInput.value.trim()}! We have noted your request for ${guestsInput.value.trim()} guest(s) on ${dateInput.value} (Phone: ${phoneInput.value.trim()}).`;
        bookingForm.classList.add('is-hidden');
        bookingSuccess.classList.remove('is-hidden');
    });

    if (newBookingBtn) {
        newBookingBtn.addEventListener('click', () => {
            bookingForm.reset();
            [nameInput, phoneInput, dateInput, guestsInput].forEach((input) => setError(input, ''));
            bookingSuccess.classList.add('is-hidden');
            bookingForm.classList.remove('is-hidden');
        });
    }
}
