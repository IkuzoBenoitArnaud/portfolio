// ==========================================
// IKUZO BENOIT ARNAUD - PORTFOLIO JAVASCRIPT
// Navigation, animations, scroll effects,
// copyright year, and contact form.
// ==========================================


// 1. SELECT HTML ELEMENTS
const menuToggle = document.querySelector("#menu-toggle");
const nav = document.querySelector("#primary-nav");
const header = document.querySelector(".site-header");
const navLinks = [...document.querySelectorAll(".nav-link")];


// 2. MOBILE NAVIGATION MENU
menuToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

  menuToggle.innerHTML = isOpen
    ? '<i class="bx bx-x"></i>'
    : '<i class="bx bx-menu"></i>';
});


// Close mobile menu after clicking a navigation link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");

    menuToggle?.setAttribute("aria-expanded", "false");

    if (menuToggle) {
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.innerHTML = '<i class="bx bx-menu"></i>';
    }
  });
});


// 3. ACTIVE NAVIGATION LINK ON SCROLL
const sections = [...document.querySelectorAll("main section[id]")];

function updateScrollState() {

  // Add a background effect to the header when scrolling
  header?.classList.toggle("scrolled", window.scrollY > 20);

  let current = "home";

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) {
      current = section.id;
    }
  });

  // Highlight the active navigation link
  navLinks.forEach((link) => {
    const active = link.getAttribute("href") === `#${current}`;

    link.classList.toggle("active", active);

    if (active) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", updateScrollState, {
  passive: true
});

updateScrollState();


// 4. SCROLL REVEAL ANIMATIONS
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          currentObserver.unobserve(entry.target);
        }

      });

    },
    {
      threshold: 0.12
    }
  );

  revealItems.forEach((item) => {
    observer.observe(item);
  });

} else {

  // Fallback for browsers without IntersectionObserver
  revealItems.forEach((item) => {
    item.classList.add("visible");
  });

}


// 5. AUTOMATIC COPYRIGHT YEAR
const yearElement = document.querySelector("#year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// 6. CONTACT FORM
// This opens the visitor's email application with
// the contact message prepared. It does not send
// the email automatically.

const contactForm = document.querySelector("#contact-form");

contactForm?.addEventListener("submit", (event) => {

  event.preventDefault();

  const formData = new FormData(contactForm);

  const name = formData.get("name");
  const email = formData.get("email");
  const subject = formData.get("subject");
  const message = formData.get("message");

  // Change this to your preferred contact email.
  const recipient = "ikuzobenoit@gmail.com";

  const body = `Name: ${name}
Email: ${email}

${message}`;

  const mailto = `mailto:${recipient}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  const formNote = document.querySelector("#form-note");

  if (formNote) {
    formNote.textContent =
      "Your email application should open with the message prepared. Review it and press Send there.";
  }

  window.location.href = mailto;

});