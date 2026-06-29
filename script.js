/**
 * AquaVibe — Interactive functionality
 * Linked from: index.html  →  ./script.js
 */

const PRICES = {
  single: { adult: 350, child: 250 },
  "day-pass": { adult: 500, child: 400 },
};

// ── Mobile Navigation ──────────────────────────
const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");
const navLinks = document.querySelectorAll(".nav__link");

navToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});
/*
This code controls the mobile navigation menu.
 It gets the menu button and navigation menu from the page. When the user clicks the menu button,
  the menu opens or closes, making it easier to use the website on mobile devices.
*/

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ── Footer Year ────────────────────────────────
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
/*
This code closes the navigation menu when a user clicks on any menu link. 
It also updates the menu button status. The second part automatically shows the current year
 in the website footer, so the copyright year is always up to date.
*/
// ── Ticket Price Calculation ───────────────────
const ticketType = document.getElementById("ticket-type");
const adultTickets = document.getElementById("adult-tickets");
const childTickets = document.getElementById("child-tickets");
const totalPriceEl = document.getElementById("total-price");

function calculateTotal() {
  const type = ticketType?.value || "single";
  const adults = Math.max(0, parseInt(adultTickets?.value, 10) || 0);
  const children = Math.max(0, parseInt(childTickets?.value, 10) || 0);
  const rates = PRICES[type] || PRICES.single;

  const total = adults * rates.adult + children * rates.child;

  if (totalPriceEl) {
    totalPriceEl.textContent = `Rs:${total.toFixed(2)}`;
  }

  return total;
}
/*
This code is used to calculate the total ticket price. 
It checks the ticket type and the number of adult and child tickets.
 Then it adds the total cost and shows the final price on the screen.
*/
[ticketType, adultTickets, childTickets].forEach((el) => {
  el?.addEventListener("input", calculateTotal);
  el?.addEventListener("change", calculateTotal);
});

calculateTotal();

// ── Set minimum booking date to today ──────────
const bookingDate = document.getElementById("booking-date");
if (bookingDate) {
  const today = new Date().toISOString().split("T")[0];
  bookingDate.setAttribute("min", today);
}
/*
This code updates the total price automatically when the user changes the ticket type 
or ticket quantity. It also sets today's date as the earliest booking date, so users can
 only book for today or a future date.
*/
// ── Form Submission Helpers ────────────────────
function showMessage(el, text, type) {
  if (!el) return;
  el.textContent = text;
  el.hidden = false;
  el.className = `form__message form__message--${type}`;
}

function hideMessage(el) {
  if (!el) return;
  el.hidden = true;
  el.textContent = "";
}
/*
This code controls the form messages. The showMessage() function shows a message 
to the user, and the hideMessage() function hides the message and removes its text.
*/

// ── Booking Form ───────────────────────────────
const bookingForm = document.getElementById("booking-form");
const bookingMessage = document.getElementById("booking-message");

bookingForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  hideMessage(bookingMessage);

  if (!bookingForm.checkValidity()) {
    bookingForm.reportValidity();
    return;
  }

  const adults = parseInt(adultTickets.value, 10) || 0;
  const children = parseInt(childTickets.value, 10) || 0;

  if (adults + children < 1) {
    showMessage(bookingMessage, "Please select at least one ticket.", "error");
    return;
  }

  const total = calculateTotal();
  const name = document.getElementById("booking-name").value;

  showMessage(
    bookingMessage,
    `Thank you, ${name}! Your booking for Rs:${total.toFixed(2)} has been received. A confirmation email is on its way.`
  );

  bookingForm.reset();
  adultTickets.value = "1";
  childTickets.value = "0";
  calculateTotal();
});
/*
This code is used for the booking form. It checks the form before submitting. If the information is correct and at least one ticket is selected, it shows a success message and clears the form. If there is a problem, it shows an error message.
*/

// ── Registration Form ──────────────────────────
const registerForm = document.getElementById("register-form");
const registerMessage = document.getElementById("register-message");

registerForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  hideMessage(registerMessage);

  if (!registerForm.checkValidity()) {
    registerForm.reportValidity();
    return;
  }

  const name = document.getElementById("reg-fullname").value;
  const membership = document.getElementById("membership-type");
  const membershipLabel = membership.options[membership.selectedIndex].text;

  showMessage(
    registerMessage,
    `Welcome, ${name}! Your ${membershipLabel} registration has been submitted successfully.`,
    "success"
  );

  registerForm.reset();
});
/*
This code is used for the registration form. It checks if the form is filled correctly.
 If everything is correct, it shows a success message with the user's name and membership type,
  and then clears the form. If any required field is missing, it asks the user to complete the form.

*/

// ── Header shadow on scroll ────────────────────
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  if (!header) return;
  header.style.boxShadow =
    window.scrollY > 10
      ? "0 4px 20px rgba(0, 119, 182, 0.15)"
      : "0 2px 8px rgba(0, 119, 182, 0.08)";
});
/*
This code changes the header shadow when the user scrolls. 
When the page is scrolled down, the header becomes more visible with a stronger shadow. 
When at the top, the shadow becomes light.
*/