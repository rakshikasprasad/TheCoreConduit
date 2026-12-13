// ===== The Core Conduit — site script =====
document.documentElement.classList.add("js");

// Where contact-form messages are sent.
const CONTACT_EMAIL = "thecoreconduitofficial@gmail.com";

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Nav: border once scrolled + mobile menu
const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav__toggle");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 10);
}, { passive: true });

function setMenu(open) {
  nav.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
document.querySelectorAll(".nav__links a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
window.addEventListener("resize", () => { if (window.innerWidth > 860) setMenu(false); });

// Phone: sticky WhatsApp / "Book a free call" bar appears after the hero and hides at the contact form
const mobileCta = document.querySelector(".mobile-cta");
const hero = document.querySelector(".hero");
const contact = document.getElementById("contact");
function updateMobileCta() {
  const pastHero = hero.getBoundingClientRect().bottom < 0;
  const atContact = contact.getBoundingClientRect().top < window.innerHeight * 0.85;
  mobileCta.classList.toggle("show", pastHero && !atContact);
}
window.addEventListener("scroll", updateMobileCta, { passive: true });
updateMobileCta();

// Reveal on scroll
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
    io.observe(el);
  });
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

// Buttons with data-service preselect that option in the contact form
document.querySelectorAll("[data-service]").forEach((btn) =>
  btn.addEventListener("click", () => {
    const opt = document.querySelector(`.chips input[value="${btn.dataset.service}"]`);
    if (opt) opt.checked = true;
  })
);

// Contact form: validates, then opens the visitor's email app with the message filled in.
// To receive messages without email apps, swap this for a form service (e.g. Formspree) later.
const form = document.getElementById("contact-form");
const status = form.querySelector(".form__status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll("[required]").forEach((field) => {
    const valid = field.value.trim() !== "" && field.checkValidity();
    field.classList.toggle("invalid", !valid);
    if (!valid) ok = false;
  });

  if (!ok) {
    status.textContent = "Please add your name, a valid email and a short message.";
    status.className = "form__status err";
    return;
  }

  const data = new FormData(form);
  const subject = `New enquiry: ${data.get("service")} from ${data.get("name")}`;
  const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone") || "-"}\nService: ${data.get("service")}\n\n${data.get("message")}`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  status.textContent = "Thanks! Your email app should open with the message ready to send.";
  status.className = "form__status ok";
  form.reset();
});

// Tap a moving row (problems or screenshots) to pause it, tap again to resume
document.querySelectorAll(".pains__viewport, .showcase").forEach((row) => {
  const track = row.querySelector(".pains__track, .showcase__track");
  row.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    track.classList.toggle("paused");
  });
});
