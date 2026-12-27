# Day 7 Notes – Table Booking Form & Validation

## What Was Built
A responsive **Book a Table** section (`#booking`) in `index.html` with five fields: Full Name, Phone Number, Booking Date, Number of Guests (1–12), and an optional Special Note.

## How Validation Works
In `js/main.js`, we listen for the form's `submit` event and call `event.preventDefault()` so the page does not reload. Each required field is checked:
- **Full Name**: Must not be empty.
- **Phone Number**: Must contain valid phone characters and 7–15 digits.
- **Booking Date**: Must not be empty or in the past.
- **Number of Guests**: Must be a whole number between 1 and 12.

## Accessible Errors & Success State
When a field is invalid, JavaScript sets `aria-invalid="true"` and writes a specific message into the linked `aria-describedby` error span. As the user types or changes a field, the error clears automatically. When all required fields are valid, the form hides and displays a confirmation summary with a **Make Another Booking** reset button.
