// Toggle menu mobile
const navToggle = document.getElementById("navToggle");
const navList = document.querySelector(".nav-list");

navToggle.addEventListener("click", () => {
  navList.classList.toggle("nav-open");
});

// Smooth scroll (semplice)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
      navList.classList.remove("nav-open");
    }
  });
});

// Validazione base form (solo lato front-end per il progetto)
const form = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    feedback.textContent = "Compila tutti i campi, per favore.";
    feedback.style.color = "#b91c1c";
    return;
  }

  // finta “success” per il progetto
  feedback.textContent = "Grazie! Ti risponderò al più presto.";
  feedback.style.color = "#15803d";
  form.reset();
});
