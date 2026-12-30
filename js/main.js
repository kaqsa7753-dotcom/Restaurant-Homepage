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

        // Update active button state and aria-pressed
        filterButtons.forEach((btn) => {
            btn.classList.remove('active');
            btn.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');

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
        const val = nameInput.value.trim();
        if (!val) {
            setError(nameInput, 'Please enter your full name.');
            return false;
        }
        setError(nameInput, '');
        return true;
    };

    const validatePhone = () => {
        const val = phoneInput.value.trim();
        const digitsOnly = val.replace(/\D/g, '');
        const validChars = /^[+\d\s()-]+$/.test(val);
        if (!val || !validChars || digitsOnly.length < 7 || digitsOnly.length > 15) {
            setError(phoneInput, 'Please enter a valid phone number (7–15 digits).');
            return false;
        }
        setError(phoneInput, '');
        return true;
    };

    const validateDate = () => {
        const val = dateInput.value;
        if (!val) {
            setError(dateInput, 'Please select a booking date.');
            return false;
        }
        if (val < getTodayString()) {
            setError(dateInput, 'Booking date cannot be in the past.');
            return false;
        }
        setError(dateInput, '');
        return true;
    };

    const validateGuests = () => {
        const raw = guestsInput.value.trim();
        const count = Number(raw);
        if (!raw || !Number.isInteger(count) || count < 1 || count > 12) {
            setError(guestsInput, 'Please enter between 1 and 12 guests.');
            return false;
        }
        setError(guestsInput, '');
        return true;
    };

    // Clear errors live as the user corrects fields
    nameInput.addEventListener('input', validateName);
    phoneInput.addEventListener('input', validatePhone);
    dateInput.addEventListener('change', validateDate);
    guestsInput.addEventListener('input', validateGuests);

    bookingForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const isNameValid = validateName();
        const isPhoneValid = validatePhone();
        const isDateValid = validateDate();
        const isGuestsValid = validateGuests();

        if (!isNameValid || !isPhoneValid || !isDateValid || !isGuestsValid) {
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
